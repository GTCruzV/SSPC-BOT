const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('embed')
    .setDescription('Crea un embed con tu mensaje'),

  async execute(interaction) {
    // Paso 1: Pedir al usuario que escriba su mensaje
    const aviso = await interaction.editReply({
      content: '✏️ Escribe el mensaje que quieres poner en el embed (tienes 2 minutos):',
      fetchReply: true,
      ephemeral: true // opcional, solo lo ve el usuario
    });

    // Paso 2: Esperar mensaje del usuario
    const filter = m => m.author.id === interaction.user.id;
    const collected = await interaction.channel.awaitMessages({
      filter,
      max: 1,
      time: 120000, // 2 minutos
      errors: ['time']
    }).catch(() => null);

    if (!collected) {
      return interaction.followUp({ content: '⏰ Se acabó el tiempo. No se creó ningún embed.', ephemeral: true });
    }

    const userMsg = collected.first();

    // Paso 3: Crear embed con el mensaje del usuario
    const embed = new EmbedBuilder()
      .setTitle('📢 Mensaje Oficial')
      .setDescription(userMsg.content)
      .setColor('#8B0000')
      .setFooter({ text: '🚓 SSPC Hermosillo RP' })
      .setTimestamp();

    // Paso 4: Eliminar el mensaje original del usuario
    await userMsg.delete().catch(() => {});
    await aviso.delete().catch(() => {});

    // Paso 5: Enviar el embed al canal
    await interaction.channel.send({ embeds: [embed] });
    // 🔹 LOG EN CONSOLA
console.log(`[Embed] ${interaction.user.tag} envió un embed con el mensaje: "${userMsg.content}"`);
  }
};