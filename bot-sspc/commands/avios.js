const { SlashCommandBuilder } = require('discord.js');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('aviso')
    .setDescription('Crea un aviso con tu mensaje'),

  async execute(interaction) {
    // Paso 1: Pedir al usuario que escriba su mensaje
    const aviso = await interaction.editReply({
      content: '✏️ Escribe el mensaje que quieres poner como aviso (tienes 2 minutos):',
      fetchReply: true,
      ephemeral: true // solo lo ve el usuario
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
      return interaction.followUp({ content: '⏰ Se acabó el tiempo. No se creó ningún aviso.', ephemeral: true });
    }

    const userMsg = collected.first();

    // Paso 3: Guardar el mensaje del usuario como aviso
    const mensajeAviso = `# --- AVISO DE LA SSPC 📢 --- \n \n ${userMsg.content}`;

    // Paso 4: Eliminar el mensaje original del usuario y el aviso temporal
    await userMsg.delete().catch(() => {});
    await aviso.delete().catch(() => {});

    // Paso 5: Enviar el aviso al canal
    await interaction.channel.send(mensajeAviso);
    // 🔹 LOG EN CONSOLA
console.log(`[Aviso] ${interaction.user.tag} envió el aviso: "${userMsg.content}"`);
  }
};