const { EmbedBuilder } = require('discord.js');

const CANAL_LOG = '1475910885162876999';
const ROL_SOPORTE = 'ID_DEL_ROL_SSPC_TEAM';

module.exports = {
  name: 'messageCreate',

  async execute(message, client) {

    if (message.author.bot) return;

    // 📩 SOLO DMs
    if (message.channel.type === 1) {

      const texto = `
-----------------------------------------
『📨』SOPORTE de ${message.author.tag}:

**💬 Mensaje:** ${message.content}
-----------------------------------------`;

console.log(`[DM] Mensaje recibido de ${message.author.tag}: ${message.content}`);

      // 📡 Enviar al canal
      const canal = client.channels.cache.get(CANAL_LOG);
      if (canal) canal.send(texto);
console.log(`[DM] Mensaje enviado al canal de log ${CANAL_LOG}`);

      // 👥 ENVIAR A TODOS LOS DEL ROL
      if (canal) {
        const miembros = canal.guild.members.cache.filter(m =>
          m.roles.cache.has(ROL_SOPORTE)
        );

        miembros.forEach(async (m) => {
          try {
            await m.send(texto);
          } catch {}
        });
      } 
};
    // =========================
    // 🚓 SISTEMA DE ARRESTOS
    // =========================
    const data = client.arrestosPendientes?.get(message.author.id);
    if (!data || !data.esperandoFotos) return;

    if (message.attachments.size > 0) {

      const canal = client.channels.cache.get(data.canal);
      if (!canal) return;

      const embed = new EmbedBuilder()
        .setTitle('📁 CARPETA DE ARRESTO – SSPC')
        .setDescription(`
# 1. Datos del Detenido
• Nombre: ${data.nombre}  
• Fecha de arresto: ${data.fecha}  
• Hora de arresto: ${data.hora}  
• Lugar del arresto: ${data.lugar}  

# 2. Motivo de la Detención
• Delito(s): ${data.delito}  

# 3. Oficial
• Nombre: ${data.oficial}  
• Apoyo: ${data.oficiales}  

# 4. Procedimiento
• ${data.procedimiento}  

# 5. Sanción
• ${data.sancion}  

# 6. Firma
• ${message.author.tag}  

# 7. Evidencias
📷 Abajo 👇
`)
        .setColor('Red');

      await canal.send({
        embeds: [embed],
        files: message.attachments.map(a => a.url)
      });

      // limpiar estado
      client.arrestosPendientes.delete(message.author.id);
    }
  }
};