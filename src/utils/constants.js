// Constantes de l'application AirSmart

// Villes de Côte d'Ivoire
export const CITIES = [
  'Abidjan',
  'Bouaké',
  'Yamoussoukro',
  'San-Pédro',
  'Daloa',
  'Korhogo',
  'Man',
  'Gagnoa',
  'Divo',
  'Abengourou',
  'Autre'
];

// Communes d'Abidjan
export const ABIDJAN_COMMUNES = [
  'Cocody',
  'Plateau',
  'Yopougon',
  'Abobo',
  'Adjamé',
  'Treichville',
  'Marcory',
  'Port-Bouët',
  'Attécoubé',
  'Koumassi',
  'Autre'
];

// Types d'utilisateurs
export const USER_TYPES = {
  HEALTHY: 'healthy',           // Utilisateur lambda
  ASTHMA: 'asthma',            // Patient asthmatique
  COPD: 'copd',                // Patient BPCO
  BOTH: 'both'                 // Asthme + BPCO
};

// Niveaux de risque
export const RISK_LEVELS = {
  LOW: {
    value: 'low',
    label: 'Faible',
    color: '#4CAF50',
    icon: '🟢',
    range: [0, 30]
  },
  MODERATE: {
    value: 'moderate',
    label: 'Modéré',
    color: '#FFC107',
    icon: '🟡',
    range: [31, 60]
  },
  HIGH: {
    value: 'high',
    label: 'Élevé',
    color: '#FF9800',
    icon: '🟠',
    range: [61, 80]
  },
  CRITICAL: {
    value: 'critical',
    label: 'Très Élevé',
    color: '#F44336',
    icon: '🔴',
    range: [81, 100]
  }
};

// Allergies communes
export const ALLERGIES = [
  'Pollen',
  'Poussière',
  'Fumée',
  'Pollution atmosphérique',
  'Animaux (chats, chiens)',
  'Parfums, produits ménagers',
  'Aliments',
  'Moisissures',
  'Autres'
];

// Statut tabagique
export const SMOKING_STATUS = {
  NEVER: 'never',              // Jamais fumé
  FORMER: 'former',            // Ancien fumeur
  CURRENT: 'current'           // Fumeur actif
};

// Fréquence des crises (pour asthme)
export const CRISIS_FREQUENCY = [
  { value: 'rare', label: 'Moins d\'une fois par mois' },
  { value: 'monthly', label: '1 à 3 fois par mois' },
  { value: 'weekly', label: '1 fois par semaine' },
  { value: 'frequent', label: 'Plusieurs fois par semaine' },
  { value: 'daily', label: 'Quotidiennement' },
  { value: 'none_recent', label: 'Pas eu de crise depuis longtemps' }
];

// Numéros d'urgence Côte d'Ivoire
export const EMERGENCY_NUMBERS = {
  SAMU: '185',
  POMPIERS: '180',
  POLICE: '111'
};

// Hôpitaux avec service pneumologie
export const HOSPITALS = [
  {
    name: 'CHU de Cocody',
    city: 'Abidjan',
    commune: 'Cocody',
    phone: '+225 27 22 44 13 45',
    hasEmergency: true
  },
  {
    name: 'CHU de Treichville',
    city: 'Abidjan',
    commune: 'Treichville',
    phone: '+225 27 21 24 31 01',
    hasEmergency: true
  },
  {
    name: 'Polyclinique Internationale Sainte Anne-Marie (PISAM)',
    city: 'Abidjan',
    commune: 'Plateau',
    phone: '+225 27 20 32 05 00',
    hasEmergency: true
  }
];

// Échelles de mesure (0-10)
export const SYMPTOM_SCALE = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

// Types de toux
export const COUGH_TYPES = ['Sèche', 'Grasse'];

// Moments d'essoufflement
export const BREATHLESSNESS_MOMENTS = [
  'Au repos',
  'À l\'effort léger',
  'Effort modéré'
];

// Niveaux d'activité
export const ACTIVITY_LEVELS = [
  'Repos',
  'Activité légère',
  'Activité normale',
  'Sport'
];

// Environnements
export const ENVIRONMENTS = [
  'Maison',
  'Travail',
  'Extérieur',
  'Transport'
];

// Expositions environnementales
export const EXPOSURES = [
  'Fumée',
  'Poussière',
  'Pollution',
  'Produits chimiques',
  'Rien de particulier'
];

// Configuration des rappels
export const REMINDER_TIMES = {
  MORNING: '08:00',
  AFTERNOON: '14:00',
  EVENING: '20:00'
};