import {initCloud,connectCloud} from './cloud.js?v=24';
import {firebaseConfig} from './firebase-config.js';
const $=s=>document.querySelector(s);
const gate=$('#authGate'),form=$('#authForm'),email=$('#authEmail'),password=$('#authPassword'),name=$('#authName'),status=$('#authStatus'),submit=$('#authSubmit'),google=$('#googleLogin'),demo=$('#demoLogin'),logout=$('#accountLogout');
const configured=!!(firebaseConfig?.apiKey&&firebaseConfig?.authDomain&&firebaseConfig?.projectId&&firebaseConfig?.appId);
let sdk,auth,ready=false,mode='login',pending=false,guestOpen=false,siteAccount=null,phoneTesting=false,confirmation=null,verifier=null;
const verified=u=>!!(u&&(u.emailVerified||u.phoneNumber&&u.providerData?.some(p=>p.providerId==='phone')));
function say(text,kind='info'){status.textContent=text;status.className='auth-notice '+kind;status.hidden=!text}
function controls(){let enable=ready&&!pending;for(const el of [email,password,name,submit,google,$('#showPassword')])el.disabled=!enable;demo.hidden=false;demo.disabled=pending;$('#phoneLogin').disabled=!enable||!phoneTesting;$('#phoneLogin').textContent=phoneTesting?'Sign in with test phone':'Phone login · test setup pending';submit.textContent=pending?'Please wait…':mode==='register'?'Create account':mode==='reset'?'Send reset email':'Sign in with email'}
function setMode(next){mode=next;const register=mode==='register',reset=mode==='reset';$('#loginTab').setAttribute('aria-selected',String(!register));$('#registerTab').setAttribute('aria-selected',String(register));$('#authTitle').textContent=register?'Create your account':reset?'Reset your password':'Welcome back';$('#authSubtitle').textContent=register?'Start preparing for your next opportunity.':reset?'Enter your email address to receive a password reset link.':'Sign in to your PlacementAI workspace.';$('#authNameWrap').hidden=!register;name.required=register;$('#authPasswordWrap').hidden=reset;password.required=!reset;password.autocomplete=register?'new-password':'current-password';password.value='';$('#authGoogleWrap').hidden=reset;$('#forgotPassword').textContent=reset?'Back to sign in':'Forgot password?';if(ready)say('');controls()}
function showGate(){guestOpen=false;siteAccount=null;connectCloud(null);window.dispatchEvent(new CustomEvent('placement-account',{detail:null}));document.body.classList.add('auth-locked');gate.hidden=false;$('.shell').inert=true;$('#sidebar').inert=true;logout.textContent='Sign in';password.value='';setMode('login')}
function showWorkspace(user){siteAccount=null;guestOpen=!user;window.dispatchEvent(new CustomEvent('placement-account',{detail:user?{uid:user.uid,displayName:user.displayName,email:user.email,provider:user.providerData.map(p=>p.providerId==='google.com'?'Google':p.providerId==='password'?'Email & password':p.providerId).join(', '),passwordSignIn:user.providerData.some(p=>p.providerId==='password')}:null}));gate.hidden=true;document.body.classList.remove('auth-locked');$('.shell').inert=false;$('#sidebar').inert=false;logout.textContent=user?'Sign out':'Sign in';password.value='';connectCloud(user)}
function errorMessage(e){switch(e?.code){case'auth/invalid-credential':case'auth/wrong-password':case'auth/user-not-found':return 'Unable to sign in with these details. Check your details or reset your password.';case'auth/email-already-in-use':return 'This address already has an account. Try signing in.';case'auth/weak-password':return 'Choose a stronger password.';case'auth/popup-closed-by-user':return 'Google sign-in was cancelled.';case'auth/account-exists-with-different-credential':return 'Use the sign-in method you originally registered with.';case'auth/unauthorized-domain':return 'This website domain is not authorized in Firebase.';case'auth/operation-not-allowed':return 'This sign-in provider is not enabled in Firebase.';case'auth/invalid-verification-code':return 'The verification code is incorrect. Try again.';case'auth/billing-not-enabled':return 'SMS billing is not enabled. Use an authorized fictional test number.';case'auth/too-many-requests':return 'Too many attempts. Try again later.';case'auth/network-request-failed':return 'Network error. Check your connection and try again.';default:return 'Authentication could not be completed. Please try again.'}}
$('#loginTab').addEventListener('click',()=>{if(!pending){closePhone();setMode('login')}});$('#registerTab').addEventListener('click',()=>{if(!pending){closePhone();setMode('register')}});$('#forgotPassword').addEventListener('click',()=>setMode(mode==='reset'?'login':'reset'));$('#showPassword').addEventListener('click',()=>{password.type=password.type==='password'?'text':'password';$('#showPassword').textContent=password.type==='password'?'Show':'Hide';$('#showPassword').setAttribute('aria-label',password.type==='password'?'Show password':'Hide password')});demo.addEventListener('click',()=>{if(!pending)showWorkspace(null)});logout.addEventListener('click',async()=>{if(siteAccount){sessionStorage.removeItem('placement-site-session');location.assign('/signout-with-chatgpt?return_to=%2F');return}if(auth?.currentUser){try{await sdk.signOut(auth)}catch{alert('Could not sign out. Please try again.')}}else showGate()});
form.addEventListener('submit',async e=>{e.preventDefault();e.stopPropagation();if(!ready||pending)return;pending=true;controls();say('');try{const address=email.value.trim();if(mode==='reset'){try{await sdk.sendPasswordResetEmail(auth,address)}catch(err){if(err?.code!=='auth/user-not-found')throw err}say('If an account exists for that email, a password reset link will be sent.','success')}else if(mode==='register'){const result=await sdk.createUserWithEmailAndPassword(auth,address,password.value);await sdk.updateProfile(result.user,{displayName:name.value.trim()});await sdk.sendEmailVerification(result.user);await sdk.signOut(auth);setMode('login');say('Account created. Check your inbox and verify your email before signing in.','success')}else{const result=await sdk.signInWithEmailAndPassword(auth,address,password.value);if(!result.user.emailVerified){await sdk.signOut(auth);say('Please verify your email before signing in. Check your inbox.')}}}catch(err){say(errorMessage(err),'error')}finally{pending=false;controls()}});
google.addEventListener('click',async()=>{if(!ready||pending)return;pending=true;controls();say('');try{await sdk.signInWithPopup(auth,new sdk.GoogleAuthProvider())}catch(e){say(errorMessage(e),'error')}finally{pending=false;controls()}});
showGate();
function showSiteAccount(data){
 siteAccount=data;guestOpen=false;
 window.dispatchEvent(new CustomEvent('placement-account',{detail:{uid:data.uid,displayName:'Student',provider:'ChatGPT',passwordSignIn:false}}));
 gate.hidden=true;document.body.classList.remove('auth-locked');$('.shell').inert=false;$('#sidebar').inert=false;logout.textContent='Sign out';
 connectCloud({uid:data.uid,site:true});
}
const siteStatus=fetch('/api/account/status',{cache:'no-store'}).then(r=>r.ok?r.json():null).catch(()=>null);
siteStatus.then(data=>{
 if(!data)return;
 phoneTesting=data.phoneTesting===true;controls();
 if(data.databaseReady===true)$('#authFinePrint').textContent='Hosted database reachable. Sign in to sync your practice summaries; guest data stays on this device.';
 const selectSite=new URLSearchParams(location.search).get('account')==='site'||sessionStorage.getItem('placement-site-session')==='yes';
 if(data.signedIn&&selectSite){sessionStorage.setItem('placement-site-session','yes');showSiteAccount(data);history.replaceState(null,'',location.pathname)}
});
let phoneEpoch=0;
function closePhone(){phoneEpoch++;confirmation=null;verifier?.clear();verifier=null;$('#phonePanel').hidden=true;form.hidden=false;$('#authGoogleWrap').hidden=false;$('#phoneCodeWrap').hidden=true;$('#phoneCode').value='';$('#phoneNumber').value='';}
$('#phoneLogin').addEventListener('click',()=>{if(!ready||!phoneTesting||pending)return;form.hidden=true;$('#authGoogleWrap').hidden=true;$('#phonePanel').hidden=false;say('Use only a Firebase-configured fictional test number.');});
$('#phoneBack').addEventListener('click',()=>{closePhone();say('');});
$('#phoneSend').addEventListener('click',async()=>{
 if(!ready||!phoneTesting||pending)return;
 const number=$('#phoneNumber').value.replace(/\s/g,'');
 // Restrict the UI to the North American reserved fictional 555-0100..0199 range.
 if(!/^\+1[2-9]\d{2}55501\d{2}$/.test(number)){say('Enter an authorized fictional +1 test number in the 555-0100–0199 range.','error');return}
 const epoch=++phoneEpoch;pending=true;controls();$('#phoneSend').disabled=true;
 try{verifier?.clear();verifier=new sdk.RecaptchaVerifier(auth,'phoneCaptcha',{size:'normal'});confirmation=await sdk.signInWithPhoneNumber(auth,number,verifier);if(epoch!==phoneEpoch)return;$('#phoneCodeWrap').hidden=false;say('Enter the configured Firebase test code.','success')}
 catch(e){if(epoch===phoneEpoch)say(errorMessage(e),'error');verifier?.clear();verifier=null}
 finally{pending=false;controls();$('#phoneSend').disabled=false}
});
$('#phoneVerify').addEventListener('click',async()=>{
 if(!confirmation||pending||!/^\d{6}$/.test($('#phoneCode').value)){say('Enter the six-digit test code.','error');return}
 pending=true;controls();$('#phoneVerify').disabled=true;
 try{await confirmation.confirm($('#phoneCode').value);closePhone()}catch(e){say(errorMessage(e),'error')}finally{pending=false;controls();$('#phoneVerify').disabled=false}
});
if(configured){
 say('Connecting to the authentication service…');$('#authFinePrint').textContent='Sign in to sync your practice history and learning progress across devices. Guests can use all tools with local data.';
 try{
  const [{initializeApp},authSDK]=await Promise.race([Promise.all([import('./vendor/firebase/client.mjs'),import('./vendor/firebase/client.mjs')]),new Promise((_,reject)=>setTimeout(()=>reject(Error('SDK timeout')),12000))]);sdk=authSDK;const app=initializeApp(firebaseConfig);auth=sdk.getAuth(app);initCloud(app);await sdk.setPersistence(auth,sdk.browserLocalPersistence);ready=true;say('');controls();
  sdk.onAuthStateChanged(auth,u=>{if(siteAccount)return;if(verified(u))showWorkspace(u);else if(!u&&!guestOpen)showGate()});
 }catch(e){say('Authentication is temporarily unavailable. You can still use all practice tools as a guest.','error');controls()}
}else{say('Authentication is not configured yet. You can explore the demo without an account.');$('#authFinePrint').textContent='Demo data stays in this browser. No email or password is collected until Firebase is connected.';controls()}

window.addEventListener('placement-password-reset',async()=>{
 const u=auth?.currentUser;
 if(!ready||!u?.emailVerified||!u.providerData.some(p=>p.providerId==='password'))return;
 if(!confirm('Send a password reset link to your verified account email?'))return;
 try{await sdk.sendPasswordResetEmail(auth,u.email);toast('Password reset link sent. Check your email.')}
 catch(e){toast(errorMessage(e))}
});
