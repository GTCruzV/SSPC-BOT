const { SlashCommandBuilder } = require('discord.js');

const ROLES_AUTORIZADOS = [
  '1467372985789714553',
  '1467051104532431082',
  '1467372488076955783'
];

const CANAL_ASCENSO = '1488812065920385154';

module.exports = {
  data: new SlashCommandBuilder()
    .setName('ascenso')
    .setDescription('Registrar un ascenso de un oficial')
    
    .addUserOption(option =>
      option.setName('usuario')
        .setDescription('Usuario que asciende')
        .setRequired(true))

    .addRoleOption(option =>
      option.setName('rol_actual')
        .setDescription('Rol actual del usuario (se quitará)')
        .setRequired(true))

    .addRoleOption(option =>
      option.setName('rol_ascenso')
        .setDescription('Rol al que asciende (se asignará)')
        .setRequired(true))

    .addStringOption(option =>
      option.setName('motivo')
        .setDescription('Motivo del ascenso')
        .setRequired(true)),

  async execute(interaction) {

    // Verificar permisos
    if (!ROLES_AUTORIZADOS.some(r => interaction.member.roles.cache.has(r))) {
      return interaction.editReply({ content: '❌ No tienes permisos para usar este comando.', ephemeral: true });
    }

    const usuario = interaction.options.getUser('usuario');
    const rolActual = interaction.options.getRole('rol_actual');
    const rolAscenso = interaction.options.getRole('rol_ascenso');
    const motivo = interaction.options.getString('motivo');

    const miembro = await interaction.guild.members.fetch(usuario.id);
    const fechaActual = new Date().toLocaleDateString('es-MX');

    const canal = interaction.guild.channels.cache.get(CANAL_ASCENSO);

    // 🔥 Quita rol actual y pone el nuevo
    await miembro.roles.remove(rolActual).catch(() => {});
    await miembro.roles.add(rolAscenso).catch(() => {});

    // 📩 MENSAJE PRIVADO
    await usuario.send(
`# 📈 Has sido ASCENDIDO en la SSPC 

🎖️ Rango anterior: ${rolActual.name}
⤴️ Nuevo rango: ${rolAscenso.name}

📝 Motivo: ${motivo}

📅 Fecha: ${fechaActual}

🎉 ¡Felicidades por tu ascenso! Sigue así, atte: ${interaction.user.tag}.`
    ).catch(() => {});

    const mensaje = `# 📈 **REGISTRO DE ASCENSO**

 **👤 OFICIAL QUE HACIENDE:** ${usuario}
 **🎖️ RANGO ACTUAL:** <@&${rolActual.id}>
 **⤴️ RANGO AL QUE HACIENDE:** <@&${rolAscenso.id}>
 **📝 MOTIVO DEL ASCENSO:** ${motivo}
 **🛡️ SUPERVISOR QUE APRUEBA:** ${interaction.user}
 **📅Fecha:** [${fechaActual}]
------------------------------------------------`;

    await canal.send(mensaje);
    // 🔹 LOG EN CONSOLA
console.log(`[Ascenso] ${interaction.user.tag} ascendió a ${usuario.tag} de ${rolActual.name} a ${rolAscenso.name} por motivo: "${motivo}"`);

    return interaction.editReply({ content: '✅ Ascenso registrado correctamente.', ephemeral: true });
  }
};