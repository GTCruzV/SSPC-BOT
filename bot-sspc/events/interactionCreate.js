const { EmbedBuilder, ButtonBuilder, ButtonStyle, ActionRowBuilder } = require('discord.js');

const arrestosPendientes = new Map();

module.exports = {
  name: 'interactionCreate',

  async execute(interaction, client) {

    // ===== COMANDOS =====
    if (interaction.isChatInputCommand()) {
      const command = client.commands.get(interaction.commandName);
      if (command) {
  try {

    await interaction.deferReply({ ephemeral: true }); // 👈 ESTA ES LA CLAVE

    await command.execute(interaction);

  } catch (err) {
    console.error(err);

    if (interaction.deferred || interaction.replied) {
      await interaction.editReply({ content: '❌ Ocurrió un error ejecutando el comando.' });
    } else {
      await interaction.reply({ content: '❌ Ocurrió un error ejecutando el comando.', ephemeral: true });
    }
  }
}
      return;
    }

    // ===== BOTONES =====
    if (interaction.isButton()) {

      // --- Botones del comando "inactividad"
      const inactividadCmd = client.commands.get('inactividad');
      if (inactividadCmd && inactividadCmd.handleButtons) {
        try {
          await inactividadCmd.handleButtons(interaction);
          return; // ya procesó el botón, salimos
        } catch (err) {
          console.error(err);
        }
      }

      // --- Botón de "enviar_arresto"
      if (interaction.customId === 'enviar_arresto') {
        const data = arrestosPendientes.get(interaction.user.id);
        if (!data) return;

        data.esperandoFotos = true;

        await interaction.reply({
          content: '📷 Envía las evidencias.',
          ephemeral: true
        });
        return;
      }
    }

    // ===== MODALES =====
    if (interaction.isModalSubmit() && interaction.customId === 'form_arresto') {

      const data = {
        nombre: interaction.fields.getTextInputValue('nombre'),
        lugar: interaction.fields.getTextInputValue('lugar'),
        delito: interaction.fields.getTextInputValue('delito'),
        oficiales: interaction.fields.getTextInputValue('oficiales'),
        procedimiento: interaction.fields.getTextInputValue('procedimiento'),
        sancion: interaction.fields.getTextInputValue('sancion'),
        fecha: new Date().toLocaleDateString(),
        hora: new Date().toLocaleTimeString(),
        oficial: interaction.user.tag,
        canal: interaction.channel.id
      };

      const boton = new ButtonBuilder()
        .setCustomId('enviar_arresto')
        .setLabel('📤 Enviar Arresto')
        .setStyle(ButtonStyle.Success);

      const fila = new ActionRowBuilder().addComponents(boton);

      arrestosPendientes.set(interaction.user.id, data);

      await interaction.reply({
        content: '✅ Arresto listo.\nPresiona ENVIAR.',
        components: [fila],
        ephemeral: true
      });
    }

    // 🔥 GUARDAR GLOBAL
    client.arrestosPendientes = arrestosPendientes;
  }
};