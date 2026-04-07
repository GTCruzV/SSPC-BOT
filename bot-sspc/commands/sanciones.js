const { SlashCommandBuilder } = require('discord.js');
const fs = require('fs');

const PATH = './placas.json';

const ROLES_AUTORIZADOS = [
  '1467372985789714553',
  '1467051104532431082',
  '1467372488076955783'
];

const ROLE_BLACKLIST = '1488812731456028813';
const CANAL_SANCION = '1471308303630864681';
const CANAL_BLACKLIST = '1485384366044483614';

module.exports = {
  data: new SlashCommandBuilder()
    .setName('bajadas')
    .setDescription('Registrar bajos de rango o blacklist')
    .addStringOption(option =>
      option.setName('tipo')
        .setDescription('Tipo de registro: bajada o Blacklist')
        .setRequired(true)
        .addChoices(
          { name: 'bajadas', value: 'sancion' },
          { name: 'Blacklist', value: 'blacklist' }
        ))
    .addUserOption(option =>
      option.setName('usuario')
        .setDescription('Usuario al que se le aplica')
        .setRequired(true))
    .addStringOption(option =>
      option.setName('motivo')
        .setDescription('Motivo del registro')
        .setRequired(true))
    .addRoleOption(option =>
      option.setName('rol_actual')
        .setDescription('Rol actual (se quitará)')
        .setRequired(false))
    .addRoleOption(option =>
      option.setName('rol_baja')
        .setDescription('Rol al que baja')
        .setRequired(false)),

  async execute(interaction) {

    if (!ROLES_AUTORIZADOS.some(r => interaction.member.roles.cache.has(r))) {
      return interaction.editreply({ content: '❌ No tienes permisos.', ephemeral: true });
    }

    const tipo = interaction.options.getString('tipo');
    const usuario = interaction.options.getUser('usuario');
    const motivo = interaction.options.getString('motivo');
    const miembro = interaction.guild.members.cache.get(usuario.id);
    const fechaActual = new Date().toLocaleDateString('es-MX');

    let mensajeFinal = '';
    let canalDestino;

    // =========================
    // 🟡 SANCIÓN
    // =========================
    if (tipo === 'sancion') {
      canalDestino = interaction.guild.channels.cache.get(CANAL_SANCION);

      const rolActual = interaction.options.getRole('rol_actual');
      const rolBaja = interaction.options.getRole('rol_baja');

      // Quitar y agregar roles
      if (rolActual) await miembro.roles.remove(rolActual).catch(() => {});
      if (rolBaja) await miembro.roles.add(rolBaja).catch(() => {});
      console.log(`[Bajadas] ${interaction.user.tag} envió baja a ${usuario.tag} (${tipo}): "${motivo}"`);
      console.log(`[Bajadas] Roles actualizados para ${usuario.tag}: -${rolActual ? rolActual.name : 'Ninguno'}, +${rolBaja ? rolBaja.name : 'Ninguno'}`);
   
      // 📩 MENSAJE PRIVADO
      await usuario.send(
`# 🔴 HAS RECIBIDO UNA BAJA DE LA SSPC

🎖️ Rango anterior: ${rolActual ? rolActual.name : 'No especificado'}
📉 Nuevo rango: ${rolBaja ? rolBaja.name : 'No especificado'}

📝 Motivo: ${motivo}
🛡️ FIRMADO POR: ${interaction.user.tag}

📅 Fecha: ${fechaActual}`
      ).catch(() => {});

      mensajeFinal = `📈 **REGISTRO DE SANCION**
👤 **OFICIAL QUE DESCIENDE:** ${usuario}
🎖️ **RANGO ACTUAL:** ${rolActual ? `<@&${rolActual.id}>` : 'Ninguno'}
📉 **RANGO AL QUE DESCIENDE:** ${rolBaja ? `<@&${rolBaja.id}>` : 'Ninguno'}
📝 **MOTIVO:** ${motivo}
🛡️ **SUPERVISOR QUE APRUEBA:** ${interaction.user}
📅 **Fecha:** [ ${fechaActual} ]
----------------------------------------------`;
    }

    // =========================
    // 🔴 BLACKLIST
    // =========================
    else if (tipo === 'blacklist') {
      canalDestino = interaction.guild.channels.cache.get(CANAL_BLACKLIST);

      // 📂 LEER placas
      let placas = {};
      if (fs.existsSync(PATH)) {
        placas = JSON.parse(fs.readFileSync(PATH, 'utf8'));
      }

      // 🔍 ELIMINAR PLACA
      for (const placa in placas) {
        if (placas[placa] === usuario.id) {
          delete placas[placa];
          break;
        }
      }

      fs.writeFileSync(PATH, JSON.stringify(placas, null, 2));

      // 🚫 ROL + BAN
      await miembro.roles.add(ROLE_BLACKLIST).catch(() => {});
      await miembro.ban({ reason: 'Blacklist SSPC' }).catch(() => {});
  console.log(`[Bajadas] ${usuario.tag} agregado a Blacklist y baneado por ${interaction.user.tag}`);

      // 📩 MENSAJE PRIVADO
      await usuario.send(
`🚫 Has sido agregado a la BLACKLIST de la SSPC
 ${usuario} gracias por tu participacion.

⚠️ Motivo: ${motivo}

❌ Ya no podrás formar parte de la corporación.

🛡️ Aplicado por: ${interaction.user.tag}
📅 Fecha: ${fechaActual}`
      ).catch(() => {});

      // 📣 MENSAJE EN CANAL (solo mencionar)
    mensajeFinal = `# BLACKLIST de la SSPC
    👤 Usuario: ${usuario}
    ⚠️ Motivo: [ ${motivo} ]
    🚫 Sanción: [ <@&${ROLE_BLACKLIST}> ]
    📅 Fecha: [ ${fechaActual} ]
    🛡️ Aprobación de superior: ${interaction.user}`;
      
    }

    else {
      return interaction.editreply({ content: '❌ Tipo inválido.', ephemeral: true });
    }

    await canalDestino.send(mensajeFinal);
    return interaction.editreply({ content: '✅ Registro realizado correctamente.', ephemeral: true });
  }
};
