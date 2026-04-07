// events/voiceJoin.js
const { EmbedBuilder } = require('discord.js');

module.exports = {
  name: 'voiceStateUpdate',

  async execute(oldState, newState) {
    const client = newState.guild.client ?? newState.guild.client;

    // ===== CANALES DE FRECUENCIA =====
    const canalesFrecuencia = ['1490415774429347920', '1454327306075246625'];
    const canalAvisos = '1471308113356263456';
    const canalSalida = '1490131938210615296';

    // Mensajes motivacionales aleatorios
    const mensajesEntrada = [
      "¡Hoy será un gran día para proteger la ciudad!",
      "Recuerda mantener la calma y la paciencia en todo momento.",
      "Cada patrulla cuenta, da lo mejor de ti.",
      "Tu esfuerzo hace la diferencia, ¡ánimo!",
      "Protege y sirve con orgullo.",
      "¡Sé el héroe que todos necesitan hoy!",
      "La seguridad de la ciudad está en tus manos, ¡vamos!",
      "Recuerda hidratarte y mantener la concentración.",
      "Tu dedicación inspira a los demás.",
      "Hoy es un buen día para marcar la diferencia.",
      "¡Que tengas un día increíble protegiendo la ciudad! 🔥",
      "Recuerda respirar profundo y mantener la calma 💪",
      "¡Cada patrulla cuenta! 🌟",
      "Eres la diferencia que esta ciudad necesita 👮‍♂️",
      "Que tu día esté lleno de logros y buenas acciones 💯",
      "¡Mantente enfocado y seguro! ⚡",
      "Tu esfuerzo hace la ciudad más segura 🛡️",
      "¡Aprovecha cada momento y aprende algo nuevo hoy! 📚",
      "Recuerda hidratarte y cuidar tu energía 💧",
      "¡Hoy es un día para ser héroe! 🦸‍♂️",
      "La disciplina trae resultados, sigue firme 🏋️",
      "Que la paciencia sea tu aliada hoy 😌",
      "¡Haz que tu entrada sea memorable! 🌟",
      "Cada paso cuenta, sigue adelante 👣",
      "No olvides sonreír y transmitir calma 😊",
      "Tu presencia hace la diferencia 🔥",
      "¡Mantén tu motivación alta! 🚀",
      "Recuerda que cada acción importa 👮",
      "Que tu día esté lleno de éxitos 🎯",
      "¡Eres parte de algo grande! 🌍",
      "La constancia vence obstáculos 💪",
      "Hoy puedes inspirar a alguien con tu ejemplo ✨",
      "¡Que tu día sea tan fuerte como tú! ⚡",
      "Mantente positivo y enfocado 🧘‍♂️",
      "Tu dedicación es admirable 👏",
      "¡Hazlo con pasión y determinación! 🔥",
      "La seguridad depende de tu esfuerzo 🛡️",
      "Cada patrulla es un paso hacia la excelencia 🌟",
      "Que tu actitud sea tu mejor arma 💥",
      "¡Sigue marcando la diferencia! 👮‍♂️",
      "Recuerda que cada día es una nueva oportunidad 🌄",
      "Mantén la disciplina y la constancia 🏋️‍♂️",
      "¡Eres un héroe, nunca lo olvides! 🦸",
      "Que la fuerza y la calma te acompañen 🌀",
      "Hoy es un gran día para proteger y servir 💪",
      "Tu compromiso inspira a todos 🔥",
      "¡Sigue brillando con tu ejemplo! ✨",
      "Que tu trabajo sea seguro y exitoso 🚓",
      "Recuerda mantener la concentración 👀",
      "¡Cada día cuenta! Hazlo memorable 🏆",
      "Tu esfuerzo es invaluable 👏",
      "Mantente alerta y seguro ⚡",
      "¡Que tu jornada sea positiva! 🌞",
      "Hazlo con amor por tu labor ❤️",
      "Cada acción buena se refleja 🌟",
      "¡Nunca subestimes tu impacto! 💥",
      "Que la motivación nunca te falte 🚀",
      "Recuerda disfrutar cada momento 😊",
      "¡Sigue siendo ejemplo de disciplina! 🛡️",
      "Tu valentía es admirable 👮‍♂️"
    ];

    const mensajesSalida = [
      "¡Buen trabajo hoy, descansa y recarga energías! 😌",
      "Recuerda que cada esfuerzo vale la pena 💪",
      "¡Gran jornada! Hoy protegiste muchas vidas 🔥",
      "Toma un momento para reflexionar y relajarte 🧘‍♂️",
      "Que mañana sea aún mejor 🌟",
      "Disfruta tu descanso, te lo mereces 😎",
      "¡Que tu esfuerzo inspire a otros! ✨",
      "Recuerda hidratarte y comer bien 💧",
      "Hoy marcaste la diferencia, bravo 👏",
      "Que tus logros de hoy te llenen de orgullo 💯",
      "¡Excelente trabajo! 🌟",
      "Relájate y celebra tus esfuerzos 🏆",
      "Cada día de trabajo cuenta, felicidades 🔥",
      "Tómate un momento para ti, lo mereces 💖",
      "Que tu noche sea tranquila y reparadora 🌙",
      "Recuerda agradecer lo bueno del día 🙏",
      "Hoy lograste mucho, descansa bien 🛌",
      "Tu dedicación es admirable 👏",
      "¡Buen descanso y hasta mañana! 🌅",
      "Recarga tu energía para nuevos retos ⚡",
      "Cada patrulla es un logro, bravo 🚓",
      "Que tu esfuerzo te llene de satisfacción 😊",
      "Hoy hiciste la diferencia, nunca lo olvides 💥",
      "Disfruta tu tiempo libre, lo ganaste 🎉",
      "Que tus sueños sean tranquilos y felices ✨",
      "Tu compromiso inspira a otros 👮",
      "¡Que tu día siguiente sea aún mejor! 🌄",
      "Tómate un respiro, lo mereces 😌",
      "Hoy protegiste la ciudad, gran trabajo 🛡️",
      "Recuerda siempre cuidar de ti también 💖",
      "Buen trabajo, cada esfuerzo cuenta 🌟",
      "Que la satisfacción te acompañe toda la noche 🌙",
      "Tu valentía es inspiradora 🔥",
      "Disfruta tu merecido descanso 🏆",
      "Recuerda sonreír, te fue muy bien 😊",
      "¡Excelente jornada, sigue así! 💪",
      "Que la paz y la tranquilidad te acompañen 🌌",
      "Hoy hiciste la diferencia, bravo 👏",
      "Recarga energías para más éxitos ⚡",
      "Cada acción cuenta, y hoy lo lograste 🏅",
      "Que la motivación nunca te falte 🚀",
      "Tómate un tiempo para ti, lo mereces 💖",
      "Buen descanso y que descanses bien 🛌",
      "Hoy lograste mucho, sigue adelante 🔥",
      "Cada jornada es un paso hacia la excelencia 🌟",
      "Disfruta tu noche, lo mereces 😎",
      "Que la satisfacción de hoy te acompañe siempre 💯",
      "Tu esfuerzo de hoy no pasa desapercibido 👮‍♂️",
      "¡Hasta mañana! Prepárate para un nuevo día 💪"
      // … agrega más hasta 50+ mensajes
    ];

    // Si entra a un canal de frecuencia
    if (newState.channelId && canalesFrecuencia.includes(newState.channelId) && (!oldState.channelId || oldState.channelId !== newState.channelId)) {
      const usuario = newState.member;

      // Mensaje en el canal de avisos (solo visible al usuario mencionándolo)
      const canal = newState.guild.channels.cache.get(canalAvisos);
      if (canal) {
        const mensajeAleatorio = mensajesEntrada[Math.floor(Math.random() * mensajesEntrada.length)];

console.log(`[VOICE] ${usuario.user.tag} entró al canal de frecuencia ${newState.channel.name} (${newState.channelId})`);
console.log(`[VOICE] Mensaje enviado en canal de avisos: ${mensajeAleatorio}`);

        // Cambiado a DM:
        usuario.send(`👋 Hola, no se te olvide marcar tu entrada.\n${mensajeAleatorio}\n------------------------------------`)
        .catch(err => console.log(`[DM ERROR] No se pudo enviar mensaje a ${usuario.user.tag}:`, err));
      }
    }

    // Si sale del canal de frecuencia
    if (oldState.channelId && canalesFrecuencia.includes(oldState.channelId) && (!newState.channelId || oldState.channelId !== newState.channelId)) {
      const usuario = oldState.member;
      const canal = oldState.guild.channels.cache.get(canalSalida);
      if (canal) {
        const mensajeAleatorio = mensajesSalida[Math.floor(Math.random() * mensajesSalida.length)];

console.log(`[VOICE] ${usuario.user.tag} salió del canal de frecuencia ${oldState.channel.name} (${oldState.channelId})`);
console.log(`[VOICE] Mensaje de salida enviado en canal ${canalSalida}: ${mensajeAleatorio}`);
        
        // Cambiado DM:
        usuario.send(`👋 Hola, no se te olvide marcar tu salida cuando termines de patrullar.\n${mensajeAleatorio}\n------------------------------------`)
  .     catch(err => console.log(`[DM ERROR] No se pudo enviar mensaje a ${usuario.user.tag}:`, err));
      }
    }

    // ===== CANALES DE ENTRENAMIENTO =====
    const canalesEntrenamiento = ['1473141568452952280', '1488846343215517766'];

    if (newState.channelId && canalesEntrenamiento.includes(newState.channelId) && (!oldState.channelId || oldState.channelId !== newState.channelId)) {
      const usuario = newState.member;
      const canal = newState.guild.channels.cache.get(newState.channelId);
      if (!canal) return;

      // Embed
      const embed = new EmbedBuilder()
        .setTitle('🏋️ Bienvenido al entrenamiento')
        .setDescription(`Hola <@${usuario.id}>, estás listo para entrenar? 💪`)
        .setColor('Blue')
        .setTimestamp()
        .setFooter({ text: '¡Dale con todo!' });

console.log(`[TRAINING] ${usuario.user.tag} entró al canal de entrenamiento ${canal.name} (${canal.id})`);
console.log(`[TRAINING] Embed de entrenamiento enviado`);

      canal.send({ content: `<@${usuario.id}>`, embeds: [embed] }).catch(console.log);
    }
  }
};
