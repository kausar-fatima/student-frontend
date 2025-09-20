export interface  Student{
    _id: string,
    name: string,
    age: number,
    picture?: string
}

export interface StudentFormData{
    name: string,
    age: string,
    picture?: File | null
}