from pydantic import BaseModel


class EmployeeCreate(BaseModel):

    name: str
    email: str
    department: str
    salary: int


class ProductCreate(BaseModel):

    product_name: str
    stock: int
    price: int
    category: str


class VendorCreate(BaseModel):

    vendor_name: str
    phone: str
    address: str