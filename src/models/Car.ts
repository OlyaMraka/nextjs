export type Car = {
    id: number;
    brand: number;
    price: number;
    year: number;
}

export type CarCardProps = {
    car: Car;
}

export type MyFormProps = {
    brand: string;
    price: number;
    year: number;
}