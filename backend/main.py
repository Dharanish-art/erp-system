from fastapi import FastAPI, Depends
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy.orm import Session

from database import engine, SessionLocal
import models
import schemas

app = FastAPI()

models.Base.metadata.create_all(bind=engine)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


def get_db():

    db = SessionLocal()

    try:
        yield db

    finally:
        db.close()


@app.get("/")
def home():
    return {"message": "ERP Backend Running"}


# EMPLOYEES

@app.post("/employees")
def create_employee(
    employee: schemas.EmployeeCreate,
    db: Session = Depends(get_db)
):

    new_employee = models.Employee(
        name=employee.name,
        email=employee.email,
        department=employee.department,
        salary=employee.salary
    )

    db.add(new_employee)
    db.commit()
    db.refresh(new_employee)

    return new_employee


@app.get("/employees")
def get_employees(
    search: str = "",
    db: Session = Depends(get_db)
):

    employees = db.query(models.Employee).filter(
        models.Employee.name.contains(search)
    ).all()

    return employees


@app.put("/employees/{employee_id}")
def update_employee(
    employee_id: int,
    employee: schemas.EmployeeCreate,
    db: Session = Depends(get_db)
):

    existing_employee = db.query(models.Employee).filter(
        models.Employee.id == employee_id
    ).first()

    if not existing_employee:
        return {"message": "Employee not found"}

    existing_employee.name = employee.name
    existing_employee.email = employee.email
    existing_employee.department = employee.department
    existing_employee.salary = employee.salary

    db.commit()

    return {"message": "Employee Updated"}


@app.delete("/employees/{employee_id}")
def delete_employee(
    employee_id: int,
    db: Session = Depends(get_db)
):

    employee = db.query(models.Employee).filter(
        models.Employee.id == employee_id
    ).first()

    if employee:
        db.delete(employee)
        db.commit()

    return {"message": "Employee Deleted"}


# PRODUCTS

@app.post("/products")
def create_product(
    product: schemas.ProductCreate,
    db: Session = Depends(get_db)
):

    new_product = models.Product(
        product_name=product.product_name,
        stock=product.stock,
        price=product.price,
        category=product.category
    )

    db.add(new_product)
    db.commit()
    db.refresh(new_product)

    return new_product


@app.get("/products")
def get_products(
    search: str = "",
    db: Session = Depends(get_db)
):

    products = db.query(models.Product).filter(
        models.Product.product_name.contains(search)
    ).all()

    return products


@app.put("/products/{product_id}")
def update_product(
    product_id: int,
    product: schemas.ProductCreate,
    db: Session = Depends(get_db)
):

    existing_product = db.query(models.Product).filter(
        models.Product.id == product_id
    ).first()

    if not existing_product:
        return {"message": "Product not found"}

    existing_product.product_name = product.product_name
    existing_product.stock = product.stock
    existing_product.price = product.price
    existing_product.category = product.category

    db.commit()

    return {"message": "Product Updated"}


@app.delete("/products/{product_id}")
def delete_product(
    product_id: int,
    db: Session = Depends(get_db)
):

    product = db.query(models.Product).filter(
        models.Product.id == product_id
    ).first()

    if product:
        db.delete(product)
        db.commit()

    return {"message": "Product Deleted"}


# VENDORS

@app.post("/vendors")
def create_vendor(
    vendor: schemas.VendorCreate,
    db: Session = Depends(get_db)
):

    new_vendor = models.Vendor(
        vendor_name=vendor.vendor_name,
        phone=vendor.phone,
        address=vendor.address
    )

    db.add(new_vendor)
    db.commit()
    db.refresh(new_vendor)

    return new_vendor


@app.get("/vendors")
def get_vendors(
    search: str = "",
    db: Session = Depends(get_db)
):

    vendors = db.query(models.Vendor).filter(
        models.Vendor.vendor_name.contains(search)
    ).all()

    return vendors


@app.put("/vendors/{vendor_id}")
def update_vendor(
    vendor_id: int,
    vendor: schemas.VendorCreate,
    db: Session = Depends(get_db)
):

    existing_vendor = db.query(models.Vendor).filter(
        models.Vendor.id == vendor_id
    ).first()

    if not existing_vendor:
        return {"message": "Vendor not found"}

    existing_vendor.vendor_name = vendor.vendor_name
    existing_vendor.phone = vendor.phone
    existing_vendor.address = vendor.address

    db.commit()

    return {"message": "Vendor Updated"}


@app.delete("/vendors/{vendor_id}")
def delete_vendor(
    vendor_id: int,
    db: Session = Depends(get_db)
):

    vendor = db.query(models.Vendor).filter(
        models.Vendor.id == vendor_id
    ).first()

    if vendor:
        db.delete(vendor)
        db.commit()

    return {"message": "Vendor Deleted"}