const chatModal = document.getElementById('chat-modal');
const openButton = document.querySelector('.hero .open-chat');
const closeButton = document.querySelector('.chat-modal__close');
const overlay = document.querySelector('.chat-modal__overlay');
const root = document.getElementById('root');

let chatbotLoaderInjected = false;
let chatbotInitialized = false;

const chatBootstrapScript = [
  'window.wxOConfiguration = {',
  '  orchestrationID: "ce25ef628eab482791dec7651284c8e9_9a413219-a777-4921-bf65-926a37dc8197",',
  '  hostURL: "https://au-syd.watson-orchestrate.cloud.ibm.com",',
  '  rootElementID: "root",',
  '  deploymentPlatform: "ibmcloud",',
  '  crn: "crn:v1:bluemix:public:watsonx-orchestrate:au-syd:a/ce25ef628eab482791dec7651284c8e9:9a413219-a777-4921-bf65-926a37dc8197::",',
  '  chatOptions: {',
  '      agentId: "aaa4428a-d145-4083-acc3-7db7a7ac7623", ',
  '  }',
  '};',
  'setTimeout(function () {',
  '  const script = document.createElement("script");',
  '  script.src = `${window.wxOConfiguration.hostURL}/wxochat/wxoLoader.js?embed=true`;', 
  '  script.addEventListener("load", function () {',
  '      wxoLoader.init();',
  '  });',
  '  document.head.appendChild(script);',
  '}, 0);'
].join('\n');

function setModalState(isOpen) {
  if (!chatModal) {
    return;
  }

  chatModal.classList.toggle('is-open', isOpen);
  chatModal.setAttribute('aria-hidden', String(!isOpen));
  document.body.style.overflow = isOpen ? 'hidden' : '';
}

function loadChatbotScript() {
  if (!root || chatbotLoaderInjected) {
    return;
  }

  const script = document.createElement('script');
  script.textContent = chatBootstrapScript;
  document.body.appendChild(script);
  chatbotLoaderInjected = true;
}

function initializeChatbotOnce() {
  if (chatbotInitialized) {
    return;
  }

  loadChatbotScript();

  if (window.wxoLoader) {
    window.wxoLoader.init();
    chatbotInitialized = true;
  }
}

function openChatModal() {
  setModalState(true);
  initializeChatbotOnce();
}

function closeChatModal() {
  setModalState(false);
}

if (openButton) {
  openButton.addEventListener('click', openChatModal);
}

if (closeButton) {
  closeButton.addEventListener('click', closeChatModal);
}

if (overlay) {
  overlay.addEventListener('click', closeChatModal);
}

window.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && chatModal && chatModal.classList.contains('is-open')) {
    closeChatModal();
  }
});
