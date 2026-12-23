// Anúncios num lugar só. No app Android usa o AdMob; no navegador mostra uma tela de simulação
const DEMO={premio:'ca-app-pub-3940256099942544/5224354917',entre:'ca-app-pub-3940256099942544/1033173712'};
const MEUS={premio:'ca-app-pub-1402876948452773/9071896889',entre:'ca-app-pub-1402876948452773/5040639187'};
const NATIVO=typeof capacitorExports!=='undefined'&&capacitorExports.Capacitor.isNativePlatform();
const TESTE={ver(tipo,fim){const o=$('ad');$('adT').textContent=tipo==='premio'?'Veja até o fim para ganhar':'Já já a feira continua';o.classList.add('on');let n=tipo==='premio'?4:3;const b=$('adX');b.disabled=true;const p=()=>{if(n>0){b.textContent='Fechar em '+n--;setTimeout(p,1000)}else{b.disabled=false;b.textContent=tipo==='premio'?'Pegar prêmio':'Fechar'}};p();b.onclick=()=>{o.classList.remove('on');fim(true)}}};
const ADMOB=NATIVO?(()=>{
 const M=capacitorExports.registerPlugin('AdMob'),ID=MODO.real?MEUS:DEMO,pronto={premio:0,entre:0},carr={premio:0,entre:0},erro={premio:0,entre:0};let pode=false,fim=null,ganhou=false,priv=false;
 async function carrega(t){if(!pode||carr[t]||pronto[t])return;carr[t]=1;try{const o={adId:ID[t],isTesting:!MODO.real};await(t==='premio'?M.prepareRewardVideoAd(o):M.prepareInterstitial(o));pronto[t]=1;erro[t]=0}catch(e){erro[t]++;setTimeout(()=>carrega(t),Math.min(300,15*2**erro[t])*1000)}carr[t]=0}
 const acaba=t=>ok=>{if(!fim)return;const f=fim;fim=null;Ads.vendo=false;pronto[t]=0;carrega(t);try{AC&&AC.resume()}catch(e){}f(ok)};
 M.addListener('onRewardedVideoAdReward',()=>{ganhou=true});
 // o prêmio às vezes chega logo depois de fechar, por isso a pequena espera
 M.addListener('onRewardedVideoAdDismissed',()=>setTimeout(()=>acaba('premio')(ganhou),250));M.addListener('onRewardedVideoAdFailedToShow',()=>acaba('premio')(false));
 M.addListener('interstitialAdDismissed',()=>acaba('entre')(true));M.addListener('interstitialAdFailedToShow',()=>acaba('entre')(true));
 async function inicia(){try{let c=await M.requestConsentInfo();if(c.status==='REQUIRED'&&c.isConsentFormAvailable)c=await M.showConsentForm();priv=c.privacyOptionsRequirementStatus==='REQUIRED';pode=c.canRequestAds}catch(e){pode=true}
  if(!pode)return;try{await M.initialize({initializeForTesting:!MODO.real,maxAdContentRating:'ParentalGuidance'});carrega('premio');carrega('entre')}catch(e){pode=false;setTimeout(inicia,60000)}}
 inicia();
 return{ver(t,f){if(fim)return;if(!pronto[t]){carrega(t);if(t==='premio'){aviso(navigator.onLine?'Nenhum vídeo disponível agora. Tente daqui a pouco':'Precisa de internet para ver o vídeo');return}return f(true)}fim=f;ganhou=false;Ads.vendo=true;try{AC&&AC.suspend()}catch(e){}(t==='premio'?M.showRewardVideoAd():M.showInterstitial()).catch(()=>acaba(t)(t!=='premio'))},
  privacidade:()=>priv,abre:()=>M.showPrivacyOptionsForm().catch(()=>{})}})():null;
const REDE=ADMOB||TESTE,Ads={ult:0,n:0,vendo:false,
 // vídeo que a pessoa escolhe ver em troca de um prêmio: só ganha quem viu até o fim
 premio(fim){som('clique');REDE.ver('premio',ok=>{Ads.ult=Date.now();if(ok)fim();else aviso('O vídeo não foi até o fim')})},
 // entre fases: só depois da fase 6, a cada 3 fases e com 2 minutos de folga
 entre(fase,fim){Ads.n++;if(fase<6||Ads.n<3||Date.now()-Ads.ult<120000)return fim();Ads.n=0;Ads.ult=Date.now();REDE.ver('entre',fim)}};
