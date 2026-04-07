const { 
  SlashCommandBuilder, 
  ActionRowBuilder, 
  ButtonBuilder, 
  ButtonStyle 
} = require('discord.js');

const CANAL_INACTIVIDAD = '1485860985612013628';

const ALTOS_MANDOS = [
  '1467372985789714553',
  '1467051104532431082',
  '1467372488076955783',
];

const solicitudes = new Map();

module.exports = {
  data: new SlashCommandBuilder()
    .setName('inactividad')
    .setDescription('Solicitar permiso de inactividad')
    .addUserOption(option =>
      option.setName('usuario')
        .setDescription('Oficial')
        .setRequired(true))
    .addStringOption(option =>
      option.setName('motivo')
        .setDescription('Motivo')
        .setRequired(true))
    .addStringOption(option =>
      option.setName('fecha_regreso')
        .setDescription('Fecha de regreso')
        .setRequired(true)),

  async execute(interaction) {

    if (!ALTOS_MANDOS.some(rol => interaction.member.roles.cache.has(rol))) {
      return interaction.editreply({ content: '❌ No autorizado.', ephemeral: true });
    }

    const usuario = interaction.options.getUser('usuario');
    const motivo = interaction.options.getString('motivo');
    const regreso = interaction.options.getString('fecha_regreso');

    const fechaInicio = new Date().toLocaleDateString('es-MX');
    const id = Date.now().toString();

    solicitudes.set(id, {
      usuario: usuario.id,
      staff: interaction.user.id,
      motivo,
      fechaInicio,
      regreso,
      aceptoUsuario: false,
      aceptoStaff: false,
      guildId: interaction.guild.id
    });

    const botones = new ActionRowBuilder().addComponents(
      new ButtonBuilder()
        .setCustomId(`aceptar_${id}`)
        .setLabel('✅ Aceptar')
        .setStyle(ButtonStyle.Success)
    );

    const texto = `📁 **Permiso de Inactividad SSPC**

Motivo: ${motivo}
Inicio: ${fechaInicio}
Regreso: ${regreso}

Presiona aceptar para confirmar.`;

    // 📩 DM usuario
    await usuario.send({
      content: texto,
      components: [botones]
    }).catch(err => console.log('Error DM usuario:', err));

    // 📩 DM staff
    await interaction.user.send({
      content: texto,
      components: [botones]
    }).catch(err => console.log('Error DM staff:', err));

    await interaction.editreply({
      content: '📩 Solicitud enviada para aprobación.',
      flags: 64
    });
    // 🔹 LOG EN CONSOLA
console.log(`[Inactividad] ${interaction.user.tag} solicitó permiso para <@${usuario.id}>. Motivo: "${motivo}", Regreso: ${regreso}`);
  },

  
  async handleButtons(interaction) {
    if (!interaction.isButton()) return;

    const [accion, id] = interaction.customId.split('_');
    if (accion !== 'aceptar') return;

    const data = solicitudes.get(id);
    if (!data) {
      return interaction.editreply({
        content: '⚠️ Esta solicitud ya no es válida o expiró.',
        ephemeral: true
      });
    }

    // Validar que solo el usuario o staff puedan usarlo
    if (interaction.user.id !== data.usuario && interaction.user.id !== data.staff) {
      return interaction.editreply({
        content: '❌ No puedes usar este botón.',
        ephemeral: true
      });
    }

    // Evitar doble aprobación
    if ((interaction.user.id === data.usuario && data.aceptoUsuario) ||
        (interaction.user.id === data.staff && data.aceptoStaff)) {
      return interaction.editreply({
        content: '⚠️ Ya habías aprobado.',
        ephemeral: true
      });
    }

    // Registrar aprobación
    if (interaction.user.id === data.usuario) data.aceptoUsuario = true;
    if (interaction.user.id === data.staff) data.aceptoStaff = true;

    await interaction.editreply({
      content: '✅ Aprobación registrada.',
      ephemeral: true
    });

    // Solo cuando ambos acepten, se registra la inactividad
    if (data.aceptoUsuario && data.aceptoStaff) {

      // Bloquear botones creando nuevos ButtonBuilder
      const mensajeOriginal = interaction.message;
      const botonesBloqueados = mensajeOriginal.components.map(row => {
        return new ActionRowBuilder().addComponents(
          row.components.map(btn => 
            new ButtonBuilder()
              .setCustomId(btn.customId)
              .setLabel(btn.label)
              .setStyle(btn.style)
              .setDisabled(true)
          )
        );
      });

      await interaction.message.edit({
        content: mensajeOriginal.content,
        components: botonesBloqueados
      });

      // Agregar rol directamente
      const guild = interaction.client.guilds.cache.get(data.guildId);
      if (!guild) return;

      const miembro = await guild.members.fetch(data.usuario);
      if (!miembro) return;

      const rolInactivo = guild.roles.cache.get('1467382366656790600');
      if (!rolInactivo) return;

      await miembro.roles.add(rolInactivo);

      // Enviar mensaje al canal de inactividad
      const canal = guild.channels.cache.get(CANAL_INACTIVIDAD);
      if (!canal) return;

      const mensaje = `# 📁 PERMISO DE INACTIVIDAD – SSPC
## 👮🏻 **Nombre:** <@${data.usuario}>
## ☘️ **Motivo:** ${data.motivo}
## 📅 **Inicio:** ${data.fechaInicio}
## 🗓️ **Regreso:** ${data.regreso}
## 👮🏼 **Firma:** <@${data.usuario}>
## 👨🏼‍💼 **Aprobado por:** <@${data.staff}>
--------------------------------------------------------------`;

      await canal.send(mensaje);
      // 🔹 LOG EN CONSOLA
console.log(`[Inactividad] Permiso aprobado para <@${data.usuario}> por <@${data.staff}>. Motivo: "${data.motivo}", Inicio: ${data.fechaInicio}, Regreso: ${data.regreso}`);
      // Borrar mensaje después de 5 segundos
      //setTimeout(() => mensajeEnviado.delete().catch(() => {}), 5000);

      // Eliminar solicitud
      solicitudes.delete(id);
    }
  }
};