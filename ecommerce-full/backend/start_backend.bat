@echo off
echo ========================================
echo   Iniciando Backend Django
echo ========================================
cd /d "%~dp0"
py manage.py runserver
pause

