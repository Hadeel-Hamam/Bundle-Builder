export interface Variant {
  id: string;
  label: string;
  image: string;
}

export interface Product {
  id: string;
  title: string;
  description?: string;
  image: string;
  defaultQty?: number;
  price: number;
  comparePrice?: number;
  badge?: string;
  required?: boolean;
  variants?: Variant[];
}

export interface Step {
  id: string;
  name: string;
  title: string;
  icon: string;
  nextLabel?: string;
  products: Product[];
}

export interface BundleData {
  steps: Step[];
}
