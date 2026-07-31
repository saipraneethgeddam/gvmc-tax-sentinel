"""SQLAlchemy ORM models with indexes tuned for the dashboard queries."""

from __future__ import annotations

from datetime import date, datetime

from sqlalchemy import (
    Boolean,
    Date,
    DateTime,
    Float,
    ForeignKey,
    Index,
    Integer,
    Numeric,
    String,
    Text,
    func,
)
from sqlalchemy.orm import Mapped, mapped_column, relationship

from app.database.session import Base


class User(Base):
    __tablename__ = "users"

    id: Mapped[int] = mapped_column(primary_key=True)
    username: Mapped[str] = mapped_column(String(64), unique=True, index=True)
    full_name: Mapped[str] = mapped_column(String(128))
    email: Mapped[str] = mapped_column(String(128), unique=True)
    designation: Mapped[str] = mapped_column(String(128), default="Revenue Officer")
    role: Mapped[str] = mapped_column(String(32), default="officer")
    hashed_password: Mapped[str] = mapped_column(String(255))
    is_active: Mapped[bool] = mapped_column(Boolean, default=True)
    created_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), server_default=func.now())


class Property(Base):
    __tablename__ = "properties"

    id: Mapped[int] = mapped_column(primary_key=True)
    property_id: Mapped[str] = mapped_column(String(32), unique=True, index=True)
    assessment_number: Mapped[str] = mapped_column(String(32), unique=True, index=True)
    owner_name: Mapped[str] = mapped_column(String(128), index=True)
    owner_mobile: Mapped[str] = mapped_column(String(15), index=True)
    address: Mapped[str] = mapped_column(Text)
    ward: Mapped[str] = mapped_column(String(32), index=True)
    zone: Mapped[str] = mapped_column(String(32), index=True)
    tax_amount: Mapped[float] = mapped_column(Numeric(12, 2))
    outstanding_amount: Mapped[float] = mapped_column(Numeric(12, 2))
    due_date: Mapped[date] = mapped_column(Date, index=True)
    last_payment_date: Mapped[date | None] = mapped_column(Date, nullable=True)
    previous_delay_days: Mapped[int] = mapped_column(Integer, default=0)
    late_payments_count: Mapped[int] = mapped_column(Integer, default=0)
    years_of_history: Mapped[int] = mapped_column(Integer, default=1)
    current_status: Mapped[str] = mapped_column(String(24), default="Unpaid", index=True)
    prediction_score: Mapped[float] = mapped_column(Float, default=0.0, index=True)
    risk_category: Mapped[str] = mapped_column(String(16), default="Low", index=True)
    created_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), server_default=func.now())

    payments: Mapped[list["PaymentHistory"]] = relationship(back_populates="property", cascade="all, delete-orphan")
    predictions: Mapped[list["Prediction"]] = relationship(back_populates="property", cascade="all, delete-orphan")

    __table_args__ = (
        Index("ix_properties_ward_zone", "ward", "zone"),
        Index("ix_properties_risk_score", "risk_category", "prediction_score"),
    )


class PaymentHistory(Base):
    __tablename__ = "payment_history"

    id: Mapped[int] = mapped_column(primary_key=True)
    property_id: Mapped[int] = mapped_column(ForeignKey("properties.id", ondelete="CASCADE"), index=True)
    amount: Mapped[float] = mapped_column(Numeric(12, 2))
    payment_date: Mapped[date] = mapped_column(Date, index=True)
    due_date: Mapped[date] = mapped_column(Date)
    delay_days: Mapped[int] = mapped_column(Integer, default=0)
    financial_year: Mapped[str] = mapped_column(String(9), index=True)

    property: Mapped[Property] = relationship(back_populates="payments")


class Prediction(Base):
    __tablename__ = "predictions"

    id: Mapped[int] = mapped_column(primary_key=True)
    property_id: Mapped[int] = mapped_column(ForeignKey("properties.id", ondelete="CASCADE"), index=True)
    probability: Mapped[float] = mapped_column(Float, index=True)
    risk_category: Mapped[str] = mapped_column(String(16), index=True)
    reason: Mapped[str] = mapped_column(Text)
    recommended_action: Mapped[str] = mapped_column(Text)
    model_version: Mapped[str] = mapped_column(String(16), default="3.1")
    created_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), server_default=func.now(), index=True)

    property: Mapped[Property] = relationship(back_populates="predictions")


class SMSHistory(Base):
    __tablename__ = "sms_history"

    id: Mapped[int] = mapped_column(primary_key=True)
    property_id: Mapped[int] = mapped_column(ForeignKey("properties.id", ondelete="CASCADE"), index=True)
    mobile: Mapped[str] = mapped_column(String(15), index=True)
    template: Mapped[str] = mapped_column(String(64))
    message: Mapped[str] = mapped_column(Text)
    status: Mapped[str] = mapped_column(String(16), default="Pending", index=True)
    provider_reference: Mapped[str | None] = mapped_column(String(64), nullable=True)
    sent_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), server_default=func.now(), index=True)


class AuditLog(Base):
    __tablename__ = "audit_logs"

    id: Mapped[int] = mapped_column(primary_key=True)
    user_id: Mapped[int | None] = mapped_column(ForeignKey("users.id", ondelete="SET NULL"), nullable=True)
    action: Mapped[str] = mapped_column(String(64), index=True)
    entity: Mapped[str] = mapped_column(String(64))
    entity_id: Mapped[str | None] = mapped_column(String(64), nullable=True)
    details: Mapped[str | None] = mapped_column(Text, nullable=True)
    ip_address: Mapped[str | None] = mapped_column(String(64), nullable=True)
    created_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), server_default=func.now(), index=True)
