from pydantic import BaseModel, ConfigDict, Field


class ProductCreate(BaseModel):
    model_config = ConfigDict(str_strip_whitespace=True, extra="forbid")

    id: str = Field(min_length=1, max_length=100)
    price: float = Field(gt=0, allow_inf_nan=False)
    image: str = Field(min_length=1, max_length=2048)


class ProductUpdate(BaseModel):
    model_config = ConfigDict(str_strip_whitespace=True, extra="forbid")

    price: float | None = Field(default=None, gt=0, allow_inf_nan=False)
    image: str | None = Field(default=None, min_length=1, max_length=2048)
