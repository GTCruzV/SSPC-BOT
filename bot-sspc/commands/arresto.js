const { SlashCommandBuilder } = require('discord.js');

const CANAL_ARRESTOS = '1457825411596685455';

module.exports = {
  data: new SlashCommandBuilder()
    .setName('arresto-sspc')
    .setDescription('Registro de arresto paso a paso'),

  async execute(interaction) {

    await interaction.editReply({
      content: '📝 Iniciando registro de arresto...',
      ephemeral: true
    });

    const channel = interaction.channel;
    const userId = interaction.user.id;

    const preguntas = [
      '👤 Nombre del detenido:',
      '📍 Lugar del arresto:',
      '⚖️ Delitos cometidos:',
      '👮 Oficiales de apoyo:',
      '💥 Uso de fuerza:',
      '⏳ Tiempo de sanción:',
      '📝 Observaciones:'
    ];

    const respuestas = [];

    for (let i = 0; i < preguntas.length; i++) {

      await interaction.followUp({
        content: preguntas[i],
        ephemeral: true
      });

      const collected = await channel.awaitMessages({
        filter: m => m.author.id === userId,
        max: 1,
        time: 60000
      });

      if (!collected.size) {
        return interaction.followUp({
          content: '❌ Tiempo agotado.',
          ephemeral: true
        });
      }

      const msg = collected.first();
      respuestas.push(msg.content);

      // 🔥 borra respuesta para que no ensucie el chat
      await msg.delete().catch(() => {});
    }

    // 📅 Datos automáticos
    const fecha = new Date().toLocaleDateString('es-MX');
    const hora = new Date().toLocaleTimeString('es-MX');

    // 📄 Mensaje final
    const mensaje = ` 
# 📁 CARPETA DE ARRESTO – SSPC

# 1. Datos del Detenido
• Nombre: ${respuestas[0]}
• Fecha de arresto: ${fecha}
• Hora de arresto: ${hora}
• Lugar del arresto: ${respuestas[1]}

# 2. Motivo de la Detención
• Delito(s): ${respuestas[2]}

# 3. Datos del Oficial
• Oficial: ${interaction.user}
• Oficiales de apoyo: ${respuestas[3]}

# 4. Procedimiento
• Lectura de derechos: Sí
• Uso de fuerza: ${respuestas[4]}
• Traslado: Sí

# 5. Sanción Aplicada
• Tiempo: ${respuestas[5]}

# 6. Observaciones
• ${respuestas[6]}

• Firma: ${interaction.user}

# 📷 Evidencias:
(Enviadas abajo)`;

    // 📷 Pedir evidencias
    await interaction.followUp({
      content: '📷 Envía las evidencias (imágenes)...',
      ephemeral: true
    });

    const evidencia = await channel.awaitMessages({
      filter: m => m.author.id === userId && m.attachments.size > 0,
      max: 1,
      time: 60000
    });

    const canal = interaction.guild.channels.cache.get(CANAL_ARRESTOS);

    if (evidencia.size > 0) {
      const msg = evidencia.first();

      await canal.send({
        content: mensaje,
        files: [...msg.attachments.values()]
      });

      // borrar evidencia del chat
      await msg.delete().catch(() => {});
    } else {
      await canal.send(mensaje);
    }

    // 🔹 LOG EN CONSOLA
console.log(`[Arresto] ${interaction.user.tag} registró un arresto para: "${respuestas[0]}" en ${fecha} a las ${hora}`);

    await interaction.followUp({
      content: '✅ Arresto registrado correctamente.',
      ephemeral: true
    });
  }
};