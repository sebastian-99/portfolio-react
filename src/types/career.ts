export interface CareerType {
  title: string;
  job: CareerItems[];
  independent: CareerItems[];
}

interface CareerItems {
  name: string;
  points: string[];
}
