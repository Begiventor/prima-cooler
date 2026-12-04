export interface ServiceOrderOption {
  value: string;
  label: string;
  image?: string;
  imageAlt?: string;
}

export interface ServiceOrderDialogProps {
  serviceName: string;
  types: readonly ServiceOrderOption[];
  complaints: readonly ServiceOrderOption[];
  initialType?: string;
  initialComplaint?: string;
  enableEmail?: boolean;
  onClose: () => void;
}
