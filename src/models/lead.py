from src.models.user import db
from datetime import datetime
import uuid

class Lead(db.Model):
    __tablename__ = 'leads'
    
    id = db.Column(db.String(36), primary_key=True, default=lambda: str(uuid.uuid4()))
    full_name = db.Column(db.String(100), nullable=False)
    email = db.Column(db.String(120), nullable=False)
    phone = db.Column(db.String(20), nullable=False)
    service_address = db.Column(db.Text, nullable=False)
    preferred_date = db.Column(db.Date, nullable=True)
    preferred_time = db.Column(db.String(20), nullable=True)  # Morning/Afternoon/Any
    job_types = db.Column(db.Text, nullable=False)  # JSON string of selected services
    job_description = db.Column(db.Text, nullable=True)
    how_heard = db.Column(db.String(100), nullable=True)
    consent_contact = db.Column(db.Boolean, nullable=False, default=True)
    created_at = db.Column(db.DateTime, nullable=False, default=datetime.utcnow)
    status = db.Column(db.String(20), nullable=False, default='new')  # new, contacted, quoted, scheduled, completed
    
    def to_dict(self):
        return {
            'id': self.id,
            'full_name': self.full_name,
            'email': self.email,
            'phone': self.phone,
            'service_address': self.service_address,
            'preferred_date': self.preferred_date.isoformat() if self.preferred_date else None,
            'preferred_time': self.preferred_time,
            'job_types': self.job_types,
            'job_description': self.job_description,
            'how_heard': self.how_heard,
            'consent_contact': self.consent_contact,
            'created_at': self.created_at.isoformat(),
            'status': self.status
        }
