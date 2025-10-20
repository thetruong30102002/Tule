import { OmiSDK } from "../sdk/index.js";

console.log("🔧 Loading MptService module...");

class MptService extends OmiSDK {
  constructor() {
    super();
    this.listAgentStatus = [];
    console.log("🔧 MptService instance created");
  }

  get agentStatus() {
    return this.listAgentStatus;
  }

  initSDK() {
    console.log("==============================================");
    console.log("🔧 MptService.initSDK() called");
    console.log("==============================================");
    /**
     * create video and audio tags before calling init
     * can be created manually or automatically via document.createElement
     * recommended to create manually for easier UI handling
     */

    const config = {
      targetElementId: "sdk-container",
      mode: "bubble",
      // forceNew: autoConnected,
      debug: true,
      //   baseUrl: env.process.BASE_URL_SDK_MPT,
      baseUrl: "https://crm-dev-v2.metechvn.com",
      localVideoId: "local",
      remoteVideoId: [
        "video1",
        "video2",
        "video3",
        "video4",
        "video5",
        "video6",
      ],
      remoteAudioId: [
        "audio1",
        "audio2",
        "audio3",
        "audio4",
        "audio5",
        "audio6",
      ],
    };

    console.log("📋 SDK Config:", config);
    console.log("🔧 Calling parent OmiSDK.init()...");

    try {
      const result = this.init(config);
      console.log("✅ OmiSDK.init() completed");
      console.log("📡 SDK should start emitting events now...");
      return result;
    } catch (error) {
      console.error("❌ Error in OmiSDK.init():", error);
      throw error;
    }
  }
  serviceLogin(username, password) {
    return this.login({
      tenantId: 4,
      username: username,
      password: password,
    });
  }
  serviceLoginSSO(ssoToken, organization) {
    return this.loginSSO({
      ssoToken,
      organization,
    });
  }
  serviceLoginWithToken(token) {
    return this.loginWithToken(token);
  }
  serviceLogout() {
    return this.logout();
  }
  serviceMakeCall(destination) {
    return this.makeCall(destination, { extraInfo: "test" });
  }
  serviceAnswerCall(options) {
    return this.answerCall({ enableVideo: true });
  }
  serviceRejectCall() {
    return this.rejectCall();
  }
  serviceHold() {
    return this.hold();
  }
  serviceUnhold() {
    return this.unhold();
  }
  serviceMute() {
    return this.mute();
  }
  serviceUnmute() {
    return this.unmute();
  }
  serviceCameraOn() {
    return this.cameraOn();
  }
  serviceCameraOff() {
    return this.cameraOff();
  }
  serviceSwitchVideo() {
    return this.switchVideo();
  }
  serviceHangup() {
    return this.hangup();
  }
  serviceCustomHangup(sessionId) {
    return this.customHangup(sessionId);
  }
  serviceChangeAgentStatus(reasonCodeId) {
    return this.changeAgentStatus(reasonCodeId);
  }
  async serviceGetAgentStatus() {
    try {
      const response = await this.getAgentStatus();
      if (response.success) {
        this.listAgentStatus = response.data;
        return response;
      }
      this.listAgentStatus = [];
      return response;
    } catch (error) {
      console.error(error);
      this.listAgentStatus = [];
      return null;
    }
  }
  serviceGetAgentQueues() {
    return this.getAgentQueues();
  }

  socketEvent(eventName, callback) {
    this.on(eventName, callback);
  }
  socketOff(eventName, callback) {
    this.off(eventName, callback);
  }
}

console.log("🔧 Creating MptService instance...");
const mptservice = new MptService();

console.log("🔧 Assigning mptService to window...");
window.mptService = mptservice;

console.log("✅ MptService is now available globally as window.mptService");
console.log("✅ You can now call window.mptService.initSDK()");

export default mptservice;
