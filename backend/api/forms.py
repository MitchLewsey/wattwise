import re

from django import forms
from django.contrib.auth.password_validation import validate_password

from .models.user import User


class SignUpForm(forms.Form):
    email = forms.EmailField()
    password = forms.CharField()
    first_name = forms.CharField(max_length=150)
    last_name = forms.CharField(max_length=150)
    postcode = forms.RegexField(
        regex=re.compile(r"^[A-Z]{1,2}[0-9][A-Z0-9]? ?[0-9][A-Z]{2}$", re.IGNORECASE),
        error_messages={"invalid": "Enter a valid UK postcode."},
    )

    def clean_email(self):
        email = self.cleaned_data["email"].lower()

        # Check user with this email doesn't exist
        if User.objects.filter(email=email).exists():
            raise forms.ValidationError("User already exists with this email")

        return email

    def clean(self):
        """Validate the password using the user's other details.

        This stops a password that is too similar to the email or names.

        Runs after all the fields are cleaned, so those values are
        available.
        """
        cleaned_data = super().clean()

        password = cleaned_data.get("password")
        if not password:
            return cleaned_data

        user = User(
            email=cleaned_data.get("email"),
            first_name=cleaned_data.get("first_name"),
            last_name=cleaned_data.get("last_name"),
        )

        try:
            validate_password(password, user)
        except forms.ValidationError as error:
            self.add_error("password", error)

        return cleaned_data
