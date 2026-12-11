export type ResourceType = 'Cow Dung' | 'Agricultural Residue' | 'Both';

export type TrackingStage =
  | 'Pending Verification'
  | 'Verified'
  | 'Scheduled for Milk-Run'
  | 'Collected'
  | 'At Biogas Plant'
  | 'Bio-Slurry Returned';

export type SmsDeliveryStatus = 'Pending' | 'Sent' | 'Failed';

export interface AdminRegistration {
  id: number;
  publicRef: string;
  uniqueId: string | null;
  uniqueIdDisplay: string;
  fullName: string;
  email: string;
  phone: string;
  contactLocked: boolean;
  resourceType: ResourceType;
  estimatedKg: number;
  address: string;
  latitude: number | null;
  longitude: number | null;
  hasGps: boolean;
  bioSlurryReturn: boolean;
  status: TrackingStage;
  isVerified: boolean;
  smsStatus: SmsDeliveryStatus;
  smsMessageId: string;
  smsError: string;
  smsProvider: string;
  clusterId: string;
  clusterName: string;
  createdAt: string;
  updatedAt: string;
}

export interface PublicTrackingRecord {
  publicRef: string;
  maskedPhone: string;
  resourceType: ResourceType;
  estimatedKg: number;
  bioSlurryReturn: boolean;
  status: TrackingStage;
  isVerified: boolean;
  smsStatus: SmsDeliveryStatus;
  clusterId: string;
  clusterName: string;
  createdAt: string;
  updatedAt: string;
}

export interface MilkRunStop {
  stopNumber: number;
  registrationId: number;
  farmerLabel: string;
  resourceType: ResourceType;
  estimatedKg: number;
  isVerified: boolean;
  status: TrackingStage;
  address: string;
  latitude: number | null;
  longitude: number | null;
  hasGps: boolean;
  distanceFromPrevKm: number;
}

export interface MilkRunRoute {
  totalDistanceKm: number;
  verifiedStopsCount: number;
  stops: MilkRunStop[];
}

export interface ClusterAggregate {
  clusterId: string;
  clusterName: string;
  totalKg: number;
  targetKg: number;
  submissionCount: number;
  readyForDispatch: boolean;
  milkRunRoute: MilkRunRoute | null;
}

export interface RegistrationCreatedResponse {
  publicRef: string;
  maskedPhone: string;
  resourceType: ResourceType;
  estimatedKg: number;
  bioSlurryReturn: boolean;
  clusterName: string;
  status: TrackingStage;
  smsStatus: SmsDeliveryStatus;
  smsProvider?: string;
  smsMessageId?: string;
  smsError?: string;
  adminNotified?: boolean;
  envCheck?: Record<string, 'Present' | 'Empty'>;
}

export interface SmsApiResponse {
  success: boolean;
  status: 'Sent' | 'Failed';
  provider?: string;
  messageId?: string;
  error?: string;
  maskedPhone?: string;
  envCheck?: Record<string, 'Present' | 'Empty'>;
}
