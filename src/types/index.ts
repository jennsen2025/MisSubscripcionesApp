export interface Subscription {
  id: string;
  name: string;
  price: number;
  date: string;
  category: string;
}

export type RootStackParamList = {
  Login: undefined;
  Register: undefined;
  Tabs: { email?: string } | undefined;
  AddSubscription: undefined;
  ServiceRegistry: { serviceId?: string } | undefined;
};

export type TabsParamList = {
  Principal: undefined;
  Suscripciones: undefined;
  Perfil: undefined;
};