/**
 * Configuration options for the SDK
 */
export interface SDKOptions {
  targetElementId?: string;
  mode?: 'none' | 'bubble';
  theme?: SDKTheme;
  baseUrl?: string;
  debug?: boolean;
  remoteAudioId?: string[];
  localVideoId?: string;
  remoteVideoId?: string[];
  forceNew?: boolean;
}

export interface SDKTheme {
  primaryColor?: string;
  secondaryColor?: string;
  textColor?: string;
  backgroundColor?: string;
  fontFamily?: string;
  borderRadius?: string;
  bubblePosition?: 'top-left' | 'top-right' | 'bottom-left' | 'bottom-right';
  customClasses?: Record<string, string>;
}

export interface LoginRequest {
  tenantId: number;
  username: string;
  password: string;
}

export interface LoginSSORequest {
  ssoToken: string;
  organization: string;
}

export interface SdkResponse {
  success: boolean;
  message: string;
  data?: any;
}

export interface CallOptions {
  did?: string;
  enableVideo?: boolean;
  remoteVideoId?: string;
  localVideoId?: string;
  extraInfo?: string;
}

export interface SdkEvent {
  name: string;
  type?: any;
  timestamp: number;
}

export enum DestinationType {
  AGENT = 'AGENT',
  QUEUE = 'QUEUE',
  EXTERNAL = 'EXTERNAL',
}

export enum TransferType {
  BLIND_TRANSFER = 'BLIND_TRANSFER',
  ATTENDED_TRANSFER = 'ATTENDED_TRANSFER',
}

export type UserInfo = {
  tenantId?: number;
  userId: number;
  userName: string;
  fullName: string;
  extension?: string;
};

export class OmiSDK {
  constructor(options?: SDKOptions);
  init(options?: SDKOptions): void;
  login(request: LoginRequest): Promise<SdkResponse>;
  loginSSO(request: LoginSSORequest): Promise<SdkResponse>;
  loginWithToken(token: string): Promise<SdkResponse>;
  logout(): Promise<SdkResponse>;
  makeCall(destination: string, options?: CallOptions): Promise<SdkResponse>;
  makeCallInternal(destination: string, extraInfo?: string): Promise<SdkResponse>;
  hangup(): Promise<SdkResponse>;
  customHangup(sessionId: string): void;
  answerCall(options?: CallOptions): Promise<SdkResponse>;
  rejectCall(): Promise<SdkResponse>;
  hold(): Promise<SdkResponse>;
  unhold(): Promise<SdkResponse>;
  mute(): Promise<SdkResponse>;
  unmute(): Promise<SdkResponse>;
  cameraOn(): Promise<SdkResponse>;
  cameraOff(): Promise<SdkResponse>;
  switchVideo(): void;
  getCurrentStatus(): Promise<SdkResponse>;
  transfer(destination: string, destinationType: DestinationType, transferType: TransferType): void;
  acceptTransfer(): void;
  refuseTransfer(): void;
  changeAgentStatus(reasonCodeId: number): Promise<SdkResponse>;
  getAgentStatus(): Promise<SdkResponse>;
  getAgentQueues(): Promise<SdkResponse>;
  getAgentQueuesById(queueId: string): Promise<SdkResponse>;
  toggleAgentQueue(queueId: string, enable: boolean): Promise<SdkResponse>;
  getGroupAgents(): Promise<SdkResponse>;
  getAgentByExtension(queueExtension: string): Promise<SdkResponse>;
  hideBubble(): Promise<SdkResponse>;
  showBubble(): Promise<SdkResponse>;
  closeSession(): void;
  getInfo(): UserInfo;
  destroy(): void;
  updateOptions(options: Partial<SDKOptions>): void;
  getVersion(): string;
  getOptions(): SDKOptions;
  on(eventName: string, callback: (data: SdkEvent) => void): void;
  off(eventName: string, callback: (data: SdkEvent) => void): void;
}

export class OmiGuestSDK {
  constructor(options: any);
  init(options: any): void;
  destroy(): void;
  getVersion(): string;
  switchCamera(facingMode: 'user' | 'environment'): Promise<SdkResponse>;
  mute(): Promise<SdkResponse>;
  unmute(): Promise<SdkResponse>;
  cameraOn(): void;
  cameraOff(): void;
  switchVideo(): Promise<SdkResponse>;
  makeCall(phone: string, options: any): Promise<SdkResponse>;
}
