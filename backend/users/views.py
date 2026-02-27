from rest_framework.generics import GenericAPIView
from rest_framework.response import Response
from .serializers import SendOTPSerializer
from .models import EmailOTP
import random
from django.core.mail import send_mail


class SendOTPView(GenericAPIView):
    serializer_class = SendOTPSerializer

    def post(self, request):
        serializer = self.get_serializer(data=request.data)
        serializer.is_valid(raise_exception=True)

        email = serializer.validated_data['email']
        otp = str(random.randint(100000, 999999))

        EmailOTP.objects.update_or_create(
            email=email,
            defaults={'otp': otp, 'is_verified': False}
        )

        send_mail(
            subject="Your OTP Code",
            message=f"Your OTP is {otp}",
            from_email=None,
            recipient_list=[email],
        )

        return Response({"message": "OTP sent successfully"})