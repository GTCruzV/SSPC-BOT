const fs = require('fs');
const PATH = './placas.json';
const { SlashCommandBuilder, ActionRowBuilder, ButtonBuilder, ButtonStyle } = require('discord.js');

function obtenerUsuarioDeLinea(linea) {
  const match = linea.match(/<@(\d+)>/);
  return match ? match[1] : null;
}

const CANAL_PLACAS = '1454191298264174826';
const ROLES_PERMITIDOS = [
  '1467372985789714553', // jefe
  '1467051104532431082', // subjefe
  '1467372488076955783', // encargado
  '1473910662299128030'  //sub encargado
];
function logAccion(tipo, staff, usuario, placaAntes, placaDespues) {
  const fecha = new Date().toLocaleString();
  

  console.log(`
[PLACAS LOG]
🕒 ${fecha}
👮 Acción: ${tipo}
👤 Staff: ${staff.tag} (${staff.id})
🎯 Usuario: ${usuario.user.tag} (${usuario.id})
📌 Antes: ${placaAntes || 'Ninguna'}
📌 Después: ${placaDespues || 'Ninguna'}
-------------------------
  `);
}

// Mapa de placas a sus 2 roles de arriba
const PLACAS = {
  'SSO-01': ['1471338551894609943', '1467372985789714553'],
  'SSO-02': ['1471338551894609943', '1467051104532431082'],
  'SSO-03': ['1471339011527151697', '1467372488076955783'],
  'SSO-04': ['1471339011527151697', '1473910662299128030'],
  'SSO-05': ['1471339011527151697', '1473910662299128030'],
  'SSO-06': ['1471339011527151697', '1473910662299128030'],
  'SSP-01': ['1471339903240634561', '1473912182340325550'],
  'SSP-02': ['1471339903240634561', '1473912182340325550'],
  'SSP-03': ['1471339903240634561', '1473912182340325550'],
  'SSP-04': ['1471339903240634561', '1469137052577566801'],
  'SSP-05': ['1471339903240634561', '1469137052577566801'],
  'SSP-06': ['1471339903240634561', '1469137052577566801'],
  'SSP-07': ['1471339903240634561', '1467041583286452224'],
  'SSP-08': ['1471339903240634561', '1467041583286452224'],
  'SSP-09': ['1471339903240634561', '1467041583286452224'],
  'SSP-10': ['1471340957038411982', '1467054333806907464'],
  'SSP-11': ['1471340957038411982', '1467054333806907464'],
  'SSP-12': ['1471340957038411982', '1467054333806907464'],
  'SSP-13': ['1471340957038411982', '1467054333806907464'],
  'SSP-14': ['1471340957038411982', '1467054333806907464'],
  'SSP-15': ['1471340957038411982', '1467054333806907464'],
  'SSP-16': ['1471340957038411982', '1467054333806907464'],
  'SSP-17': ['1471340957038411982', '1467054333806907464'],
  'SSP-18': ['1471340957038411982', '1467054333806907464'],
  'SSP-19': ['1471340957038411982', '1467054333806907464'],
  'SSP-20': ['1471340957038411982', '1467054333806907464'],
  'SSP-21': ['1471340957038411982', '1467054333806907464'],
  'SSP-22': ['1471340957038411982', '1467054333806907464'],
  'SSP-23': ['1471340802700480635', '1466986015515345038'],
  'SSP-24': ['1471340802700480635', '1466986015515345038'],
  'SSP-25': ['1471340802700480635', '1466986015515345038'],
  'SSP-26': ['1471340802700480635', '1466986015515345038'],
  'SSP-27': ['1471340802700480635', '1466986015515345038'],
  'SSP-28': ['1471340802700480635', '1466986015515345038'],
  'SSP-29': ['1471340802700480635', '1466986015515345038'],
  'SSP-30': ['1471340802700480635', '1466986015515345038'],
  'SSP-31': ['1471340802700480635', '1466986015515345038'],
  'SSP-32': ['1471340802700480635', '1466986015515345038'],
  'SSP-33': ['1471340802700480635', '1466986015515345038'],
  'SSP-34': ['1471340802700480635', '1466986015515345038'],
  'SSP-35': ['1471340802700480635', '1466986015515345038'],
  'SSP-36': ['1471340802700480635', '1467373366687043816'],
  'SSP-37': ['1471340802700480635', '1467373366687043816'],
  'SSP-38': ['1471340802700480635', '1467373366687043816'],
  'SSP-39': ['1471340802700480635', '1467373366687043816'],
  'SSP-40': ['1471340802700480635', '1467373366687043816'],
  'SSP-41': ['1471340802700480635', '1467373366687043816'],
  'SSP-42': ['1471340802700480635', '1467373366687043816'],
  'SSP-43': ['1471340802700480635', '1467373366687043816'],
  'SSP-44': ['1471340802700480635', '1467373366687043816'],
  'SSP-45': ['1471340802700480635', '1467373366687043816'],
  'SSP-46': ['1471340802700480635', '1467373366687043816'],
  'SSP-47': ['1471340802700480635', '1467373366687043816'],
  'SSP-48': ['1471340802700480635', '1467373366687043816'],
  'SSP-49': ['1471340802700480635', '1467373366687043816'],
  'SSP-50': ['1471340802700480635', '1467373366687043816'],
  'SPE-10': ['1471340957038411982', '1467046257662103573'],
  'SPE-20': ['1471340957038411982', '1467046257662103573'],
  'SPE-30': ['1471340957038411982', '1467046257662103573'],
  'SPE-40': ['1471340957038411982', '1467046257662103573'],
  'SPE-50': ['1471340957038411982', '1467046257662103573'],
  'SPE-60': ['1471340957038411982', '1467046257662103573'],
  'SPE-70': ['1471340957038411982', '1467046257662103573'],
  'SPE-80': ['1471340957038411982', '1467046257662103573'],
  'SPE-90': ['1471340957038411982', '1467046257662103573'],
  'SPE-100': ['1471340957038411982', '1467046257662103573'],
};

module.exports = {
  data: new SlashCommandBuilder()
    .setName('placas')
    .setDescription('Mostrar placas'),

  async execute(interaction) {
    if (interaction.channel.id !== CANAL_PLACAS) {
      return interaction.editreply({ content: '❌ Este comando solo puede usarse en el canal de placas.', ephemeral: true });
    }

    const contenido = `
# ----- PLACAS SSPC -----

<@&1471338551894609943> 
<@&1467372985789714553> 
SSO-01< <@1226420797787209810> 
<@&1467051104532431082> 
SSO-02< <@990356271800651787> 

<@&1471339011527151697> 
<@&1467372488076955783> 
SSO-03 <@1458555341661802637> 
<@&1473910662299128030> 
SSO-04< <@748138816153583676>
SSO-05< <@ 
SSO-06< <@

<@&1473911339159388284> 
SST-01< @
SST-02< @

<@&1467046451811979304> 
SSI-10< @ 
SSI-20< @
SSI-30< @
SSI-40< @
SSI-50< @ 

<@&1471339903240634561> 
<@&1473912182340325550> 
SSP-01< @
SSP-02< @
SSP-03< @ 
<@&1469137052577566801> 
SSP-04< @ 
SSP-05< @
SSP-06< @
<@&1467041583286452224> 
SSP-07< @   
SSP-08< <@1431119806584721488>  
SSP-09< <@

<@&1471340957038411982> 
<@&1467046257662103573> 
SPE-10< @
SPE-20< @
SPE-30< @ 
SPE-40< @
SPE-50< @
SPE-60< @ 
SPE-70< @
SPE-80< @
SPE-90< @
SPE-100< @

<@&1467054333806907464>  
SSP-10< <@1139287923548762254>
SSP-11< <@1216962706028888190>
SSP-12< @ 
SSP-13< @
SSP-14< @
SSP-15< @
SSP-16< @ 
SSP-17< @
SSP-18< @
SSP-19< @
SSP-20< @
SSP-21< @ 
SSP-22< @ 

<@&1471340802700480635>   
<@&1466986015515345038>
SSP-23< <@1449089106045960223> 
SSP-24< <@ 
SSP-25< <@1452890606970867838> 
SSP-26< <@1393750469008035960>  
SSP-27< <@1253587697650630739> 
SSP-28< @ 
SSP-29< @
SSP-30< <@1448087204327985306>
SSP-31< @ 
SSP-32< @
SSP-33< @
SSP-34< @
SSP-35< @
<@&1467373366687043816> 
SSP-36< <@1398884254846287943>
SSP-37< @
SSP-38< <@1105921414793539715>
SSP-39< <@854713500634185799> 
SSP-40< <@1291902910891950091> 
SSP-41< <@1470624538239701109> 
SSP-42< <@1490497016600465519>
SSP-43< <@513804347189231626>
SSP-44< <@1401273249752416408> 
SSP-45< @
SSP-46< <@557015465688432671> 
SSP-47< <@1309665139036917790>
SSP-48< @
SSP-49< @
SSP-50< @
`;
    
    // Guardamos una copia inicial del estado del embed
let estadoEmbed;

if (fs.existsSync(PATH)) {
  estadoEmbed = JSON.parse(fs.readFileSync(PATH, 'utf8'));
} else {
  estadoEmbed = contenido.split('\n');
}
const estadoInicial = [...estadoEmbed]; // Para reiniciar al final

const row = new ActionRowBuilder()
  .addComponents(
    new ButtonBuilder()
      .setCustomId('agregar')
      .setLabel('Agregar Persona')
      .setStyle(ButtonStyle.Success),
    new ButtonBuilder()
      .setCustomId('quitar')
      .setLabel('Quitar Persona')
      .setStyle(ButtonStyle.Danger),
    new ButtonBuilder()
      .setCustomId('modificar')
      .setLabel('Modificar Placa')
      .setStyle(ButtonStyle.Primary)
  );

const msg = await interaction.editreply({ content: contenido, components: [row], fetchReply: true });

const filter = i => ['agregar', 'quitar', 'modificar'].includes(i.customId) && ROLES_PERMITIDOS.some(r => i.member.roles.cache.has(r));
const collector = msg.createMessageComponentCollector({ filter, time: 60 * 60 * 60 * 1000 });

collector.on('collect', async i => {
  await i.deferUpdate();

  let accionTexto =
  i.customId === 'agregar' ? 'AGREGAR' :
  i.customId === 'quitar' ? 'QUITAR' :
  'MODIFICAR';

const aviso = await i.channel.send(
  `⚡ ${i.user}, elegiste **${accionTexto}**.\nMenciona al usuario y la placa en formato: @usuario / SSP-00`
);

  const respuestaFilter = m => m.author.id === i.user.id && m.content.includes('/');
  const collected = await i.channel.awaitMessages({ filter: respuestaFilter, max: 1, time: 120000, errors: ['time'] }).catch(() => null);

  if (!collected) {
    await aviso.edit('⏰ Tiempo agotado, no se hizo ningún cambio.');
    return setTimeout(() => aviso.delete().catch(() => {}), 1000);
  }

  const userMsg = collected.first();
  const mensaje = userMsg.content.trim().toUpperCase();
  const [userMention, placa] = mensaje.split('/').map(s => s.trim());

  const usuario = interaction.guild.members.cache.get(userMention.replace(/[<@!>]/g, '')) || userMsg.mentions.members.first();
  if (!usuario) {
    await aviso.edit('❌ Usuario no encontrado.');
    setTimeout(() => aviso.delete().catch(() => {}), 1000);
    return setTimeout(() => userMsg.delete().catch(() => {}), 1000);
  }
  if (!placa || !PLACAS[placa]) {
    await aviso.edit('❌ Placa no encontrada.');
    setTimeout(() => aviso.delete().catch(() => {}), 1000);
    return setTimeout(() => userMsg.delete().catch(() => {}), 1000);
  }

  // BUSCAR O ACTUALIZAR EN EL ESTADO
  if (i.customId === 'agregar') {
    const index = estadoEmbed.findIndex(line => line.includes(placa));
    const linea = estadoEmbed[index];

  if (linea.includes('<@')) {
  const userId = obtenerUsuarioDeLinea(linea);
  await aviso.edit(`❌ Esa placa ya está ocupada por <@${userId}>`);
  setTimeout(() => aviso.delete().catch(() => {}), 800);
  setTimeout(() => userMsg.delete().catch(() => {}), 500);
  return;
}
    if (index !== -1) {
      const nombreBase = usuario.displayName.split('/')[0].trim()
      await usuario.setNickname(`${nombreBase} / ${placa}`).catch(() => {});
      for (const rolId of PLACAS[placa]) await usuario.roles.add(rolId).catch(() => {});
      estadoEmbed[index] = `${placa}< <@${usuario.id}>`;
      logAccion(
  'AGREGAR',
  i.user,
  usuario,
  null,
  placa
);
    }
  } else if (i.customId === 'quitar') {
  const index = estadoEmbed.findIndex(line => line.includes(placa));

  if (index !== -1) {
    const linea = estadoEmbed[index];

    // ❌ Verificar si el usuario realmente está en esa placa
    if (!linea.includes(`<@${usuario.id}>`)) {
      await aviso.edit(`❌ Ese usuario no tiene la placa ${placa}`);
      setTimeout(() => aviso.delete().catch(() => {}), 800);
      setTimeout(() => userMsg.delete().catch(() => {}), 500);
      return;
    }

    // ✅ Ahora sí quitar
    for (const rolId of PLACAS[placa]) {
      await usuario.roles.remove(rolId).catch(() => {});
    }

    await usuario.setNickname(null).catch(() => {});
    estadoEmbed[index] = `${placa}< @`;

    logAccion(
      'QUITAR',
      i.user,
      usuario,
      placa,
      null
    );
  }
  } else if (i.customId === 'modificar') {
    // Quitar placas anteriores
    for (let p in PLACAS) {
      const idx = estadoEmbed.findIndex(line => line.includes(`<@${usuario.id}>`) && line.includes(p));
      if (idx !== -1) {
        for (const rolId of PLACAS[p]) await usuario.roles.remove(rolId).catch(() => {});
        estadoEmbed[idx] = `${p}< @`;
        logAccion(
  'MODIFICAR',
  i.user,
  usuario,
  'Anterior',
  placa
);
      }
      const indexNueva = estadoEmbed.findIndex(line => line.includes(placa));
      const lineaNueva = estadoEmbed[indexNueva];

  if (lineaNueva.includes('<@') && !lineaNueva.includes(`<@${usuario.id}>`)) {
  const userId = obtenerUsuarioDeLinea(lineaNueva);
  await aviso.edit(`❌ Esa placa ya está ocupada por <@${userId}>`);
  setTimeout(() => aviso.delete().catch(() => {}), 800);
  setTimeout(() => userMsg.delete().catch(() => {}), 500);
  return;
}
    }
    
    // Asignar nueva placa
    for (const rolId of PLACAS[placa]) await usuario.roles.add(rolId).catch(() => {});
    const nombreBase = usuario.displayName.split('/')[0].trim()
    await usuario.setNickname(`${nombreBase} / ${placa}`).catch(() => {});
    const indexNueva = estadoEmbed.findIndex(line => line.includes(placa));
    if (indexNueva !== -1) estadoEmbed[indexNueva] = `${placa}< <@${usuario.id}>`;
  }

  // Actualizar embed con estado interno
  const nuevoContenido = estadoEmbed.join('\n');
  await msg.edit({ content: nuevoContenido });
  fs.writeFileSync(PATH, JSON.stringify(estadoEmbed, null, 2));

  await aviso.edit(`✅ Acción realizada: ${i.customId === 'agregar' ? 'Agregado' : i.customId === 'quitar' ? 'Quitado' : 'Modificado'} ${usuario.user.tag} en ${placa}`);

  // Eliminar mensajes de aviso y usuario
  setTimeout(() => aviso.delete().catch(() => {}), 500);
  setTimeout(() => userMsg.delete().catch(() => {}), 500);
});

// Cuando el collector termina, reiniciamos el embed al estado inicial
collector.on('end', async () => {
  // Reiniciamos el estado interno
  estadoEmbed = [...estadoInicial]; 
 

  // Editamos el mensaje, pero volvemos a colocar los botones
  await msg.edit({ content: estadoEmbed.join('\n'), components: [row] });
  console.log('Collector terminado, embed reiniciado.');
});
    }
}
