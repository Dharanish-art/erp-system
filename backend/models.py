from sqlalchemy import Column, Integer, String
from database import Base


class User(Base):

    __tablename__ = "users"

    id = Column(Integer, primary_key=True, index=True)

    username = Column(String(100), unique=True)

    password = Column(String(255))

    role = Column(String(50))


class Employee(Base):

    __tablename__ = "employees"

    id = Column(Integer, primary_key=True, index=True)

    name = Column(String(100))

    email = Column(String(100))

    department = Column(String(100))

    salary = Column(Integer)


class Product(Base):

    __tablename__ = "products"

    id = Column(Integer, primary_key=True, index=True)

    product_name = Column(String(100))

    stock = Column(Integer)

    price = Column(Integer)

    category = Column(String(100))


class Vendor(Base):

    __tablename__ = "vendors"

    id = Column(Integer, primary_key=True, index=True)

    vendor_name = Column(String(100))

    phone = Column(String(50))

    address = Column(String(255))