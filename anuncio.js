// Anúncios num lugar só. Hoje é simulação; para valer, troque PROVEDOR e preencha a rede em REDES
const REDES={
 teste:{ver(tipo,fim){const o=$('ad');$('adT').textContent=tipo==='premio'?'Veja até o fim para ganhar':'Já já a feira continua';o.classList.add('on');let n=tipo==='premio'?4:3;const b=$('adX');b.disabled=true;const p=()=>{if(n>0){b.textContent='Fechar em '+n--;setTimeout(p,1000)}else{b.disabled=false;b.textContent=tipo==='premio'?'Pegar prêmio':'Fechar'}};p();b.onclick=()=>{o.classList.remove('on');fim(true)}}}
};
const PROVEDOR='teste',Ads={ult:0,n:0,
 // vídeo que a pessoa escolhe ver em troca de um prêmio
 premio(fim){som('clique');REDES[PROVEDOR].ver('premio',ok=>{Ads.ult=Date.now();if(ok)fim()})},
 // entre fases: só depois da fase 6, a cada 3 fases e com 2 minutos de folga
 entre(fase,fim){Ads.n++;if(fase<6||Ads.n<3||Date.now()-Ads.ult<120000)return fim();Ads.n=0;Ads.ult=Date.now();REDES[PROVEDOR].ver('entre',fim)}};
