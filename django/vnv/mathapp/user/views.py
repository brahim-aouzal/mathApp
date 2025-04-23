from django.contrib.auth.models import User
from django.http import JsonResponse
from django.views.decorators.csrf import csrf_exempt
from django.contrib.auth import authenticate, login as django_login
from django.contrib.auth.decorators import login_required
from rest_framework.authentication import TokenAuthentication
from rest_framework.decorators import authentication_classes
from rest_framework.authtoken.models import Token
from rest_framework.decorators import api_view, authentication_classes, permission_classes
from rest_framework.permissions import IsAuthenticated

import json
import logging

logger = logging.getLogger(__name__)

@csrf_exempt
def register(request):
    try:
        data = json.loads(request.body)
        username = data.get("username")
        password = data.get("password")
        email = data.get("email")
        first_name = data.get("first_name")
        last_name = data.get("last_name")
        print(username, password)

        if username and password:
            user = User.objects.create_user(username=username, password=password, email=email, first_name=first_name, last_name=last_name)
            user.save()
            usera = authenticate(request, username=username, password=password)
            if usera is not None:
                django_login(request, usera)
                token, created = Token.objects.get_or_create(user=user)
                print("user created")
                return JsonResponse({"message": "user", "is_authenticate": request.user.is_authenticated, "token": token.key}, status=200)
        else:
            return JsonResponse({"error": "Invalid credentials"}, status=400)
    except json.JSONDecodeError:
        return JsonResponse({"error": "Invalid JSON format"}, status=400)

@csrf_exempt
def login(request):
    try:
        # Parse the JSON body
        data = json.loads(request.body)
        username = data.get("username")
        password = data.get("password")

        # Validate input
        if not username or not password:
            return JsonResponse({"error": "Username and password are required."}, status=400)

        # Authenticate the user
        user = authenticate(request, username=username, password=password)
        if user is not None:
            # Log in the user
            django_login(request, user)
            # Generate or retrieve the token
            token, created = Token.objects.get_or_create(user=user)
            return JsonResponse({
                "message": "Login successful.",
                "is_authenticated": True,
                "token": token.key
            }, status=200)
        else:
            return JsonResponse({"error": "Invalid username or password."}, status=401)

    except json.JSONDecodeError:
        return JsonResponse({"error": "Invalid JSON format."}, status=400)
    except Exception as e:
        return JsonResponse({"error": f"An unexpected error occurred: {str(e)}"}, status=500)

@api_view(['GET'])
@authentication_classes([TokenAuthentication])
@permission_classes([IsAuthenticated])
def check_auth(request):
    
    if request.user.is_authenticated:
        return JsonResponse({"authenticated": True, "username": request.user.username, "email": request.user.email, "first_name": request.user.first_name, "last_name": request.user.last_name})
    return JsonResponse({"authenticated": False})


@api_view(['POST'])
@authentication_classes([TokenAuthentication])
@permission_classes([IsAuthenticated])
def logout(request):
    try:
        logger.info(f"Logout request received for user: {request.user}")
        # Log out the user
       
        # Delete the user's token
        request.user.auth_token.delete()
        return JsonResponse({"message": "Logged out successfully"}, status=200)
    except Exception as e:
        logger.error(f"Logout failed: {str(e)}")
        return JsonResponse({"error": "Failed to log out"}, status=400)