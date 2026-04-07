const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

const ROLES_PERMITIDOS = [
  '1467372985789714553',
  '1467051104532431082',
  '1467372488076955783'
];

module.exports = {
  data: new SlashCommandBuilder()
    .setName('panel')
    .setDescription('Enviar mensaje por el bot')
    .addUserOption(option =>
      option.setName('usuario')
        .setDescription('Usuario a contactar')
        .setRequired(true))
    .addStringOption(option =>
      option.setName('mensaje')
        .setDescription('Mensaje a enviar')
        .setRequired(true)),

  async execute(interaction) {

    if (!ROLES_PERMITIDOS.some(r => interaction.member.roles.cache.has(r))) {
      return interaction.editreply({
        content: '❌ No autorizado.'
      });
    }

    const usuario = interaction.options.getUser('usuario');
    const mensaje = interaction.options.getString('mensaje');

    try {
      // 📩 Enviar DM
      await usuario.send(`『📨』SOPORTE: \n ${mensaje}`);
      // 🔹 LOG EN CONSOLA
console.log(`[Panel] ${interaction.user.tag} envió mensaje a ${usuario.tag}: "${mensaje}"`);

      // 📢 EMBED EN EL CANAL
      const embed = new EmbedBuilder()
        .setTitle('📨 MENSAJE ENVIADO')
        .setColor('Blue')
        .addFields(
          { name: '👮 Enviado por', value: `${interaction.user.tag}`, inline: true },
          { name: '👤 Usuario', value: `${usuario.tag}`, inline: true },
          { name: '💬 Mensaje', value: mensaje }
        )
        .setTimestamp();

      await interaction.editreply({
        embeds: [embed] 
      });

    } catch {
      console.log(`[Panel] ERROR al enviar mensaje de ${interaction.user.tag} a ${usuario.tag}`);
      await interaction.editreply({
        content: '❌ No se pudo enviar el mensaje.'
      });
    }
  }
};