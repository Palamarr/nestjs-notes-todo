docker-compose build  # спочатку збудувати заново
docker-compose up -d   # потім запустити
curl -X DELETE http://localhost:3000/api/v1/note/delete/(id for remove) #видалити id
