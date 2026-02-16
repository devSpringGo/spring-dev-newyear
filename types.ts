export interface CardConfig {
  sender: string;
  recipient: string;
  message: string;
}

export interface Particle {
  id: number;
  x: number;
  y: number;
  color: string;
  size: number;
  delay: number;
}