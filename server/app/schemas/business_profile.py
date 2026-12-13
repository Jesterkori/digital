"""Business Profile schemas"""
import re

from pydantic import BaseModel, EmailStr, Field, field_validator
from datetime import datetime
from typing import Optional


class BusinessProfileResponse(BaseModel):
    """Business profile response"""
    id: str
    user_id: str
    name: str
    registered_name: str
    email: str
    phone: str
    gstin: Optional[str] = None
    address: Optional[str] = None
    pan: Optional[str] = None
    cin: Optional[str] = None
    msme_no: Optional[str] = None
    bank_account_name: Optional[str] = None
    bank_account_number: Optional[str] = None
    bank_ifsc: Optional[str] = None
    bank_name: Optional[str] = None
    bank_upi_id: Optional[str] = None
    profile_photo_url: Optional[str] = None
    company_logo_url: Optional[str] = None
    created_at: datetime
    updated_at: Optional[datetime] = None

    class Config:
        from_attributes = True


class BusinessProfileUpdateRequest(BaseModel):
    """Business profile update request"""
    name: Optional[str] = None
    registered_name: Optional[str] = None
    email: Optional[EmailStr] = None
    phone: Optional[str] = None
    gstin: Optional[str] = Field(None, min_length=15, max_length=15)
    address: Optional[str] = None
    pan: Optional[str] = Field(None, min_length=10, max_length=10)
    cin: Optional[str] = None
    msme_no: Optional[str] = None
    bank_account_name: Optional[str] = None
    bank_account_number: Optional[str] = None
    bank_ifsc: Optional[str] = None
    bank_name: Optional[str] = None
    bank_upi_id: Optional[str] = None
    profile_photo_url: Optional[str] = None
    company_logo_url: Optional[str] = None


# A resized image sent by the Account page (data: URL), or a plain web link.
_IMAGE_DATA_URL = re.compile(r"^data:image/(png|jpeg|webp|gif);base64,[A-Za-z0-9+/=]+$")
_MAX_IMAGE_CHARS = 500_000  # ~370 KB image; the page sends ~20-80 KB


class FileUploadRequest(BaseModel):
    """Profile photo / company logo: an image data: URL or an https link"""
    file_type: str = Field(..., description="'profile_photo' or 'company_logo'")
    drive_url: str = Field(..., description="Image as a data: URL, or an https link")

    @field_validator("drive_url")
    @classmethod
    def _check_image(cls, value: str) -> str:
        value = (value or "").strip()
        if len(value) > _MAX_IMAGE_CHARS:
            raise ValueError("Image is too large; please choose a smaller picture")
        if value.startswith("https://") or _IMAGE_DATA_URL.match(value):
            return value
        raise ValueError("Upload a PNG, JPEG, WebP or GIF image")
