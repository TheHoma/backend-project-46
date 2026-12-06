# Вычислитель отличий (JS)

[![hexlet-check](https://github.com/TheHoma/backend-project-46/actions/workflows/hexlet-check.yml/badge.svg)](https://github.com/TheHoma/backend-project-46/actions) [![CI](https://github.com/TheHoma/backend-project-46/actions/workflows/main.yml/badge.svg)](https://github.com/TheHoma/backend-project-46/actions)

Узнаете, как создавать cli приложения, парсить и форматировать данные в json, yaml. Научитесь проектировать архитектуру приложений. А также писать unit-тесты.

Учебный проект Хекслета: https://ru.hexlet.io/programs/backend<br>
Как это должно работать: https://asciinema.org/a/Pe6QypnLEmFWssNAjCOJN1iii

## Стек

- JavaScript

## Минимальные требования

- 🟣 **Node.js** 18+
- 📦 **npm**
- 👾 **make**


## Установка


```bash
git clone https://github.com/TheHoma/backend-project-46.git
cd backend-project-46
make install
npm link
```

- `npm link` — регистрирует исполняемые файлы пакета глобально, после чего утилита запускается по имени `gendiff` как обычная команда.

## Описание проекта

«Вычислитель отличий» — программа, которая определяет разницу между двумя структурами данных. Это популярная задача, для которой существуют онлайн-сервисы вроде [jsondiff](http://www.jsondiff.com/); похожий механизм используется при выводе тестов и при отслеживании изменений в конфигурационных файлах.

## Использование

| 📄 Формат | 🎬 Демонстрация |
|:---|:---:|
| Сравнение JSON | [![asciinema](https://img.shields.io/badge/asciinema-смотреть-blueviolet)](https://asciinema.org/a/XGfzaZsyXnIe9Hvf) |
| Сравнение YAML | [![asciinema](https://img.shields.io/badge/asciinema-смотреть-blueviolet)](https://asciinema.org/a/li9HYWhvW6W5HvSM) |
| Сравнение вложенных структур (stylish) | [![asciinema](https://img.shields.io/badge/asciinema-смотреть-blueviolet)](https://asciinema.org/a/d8k58wgvjIulcv4o) |
| Сравнение вложенных структур (plain) | [![asciinema](https://img.shields.io/badge/asciinema-смотреть-blueviolet)](https://asciinema.org/a/nUlGH764JWKKGwWM) |
| Сравнение вложенных структур (json) | [![asciinema](https://img.shields.io/badge/asciinema-смотреть-blueviolet)](https://asciinema.org/a/FoKqzIFeiy0lwczZ) |


---

<details>
<summary>Автоматические тесты Хекслета</summary>

Тесты запускаются на каждый коммит. За запуск отвечает файл `.github/workflows/hexlet-check.yml` — не удаляйте и не переименовывайте ни его, ни репозиторий.

</details>

## О Хекслете

[Хекслет](https://ru.hexlet.io/) — школа программирования: авторские программы обучения с практикой, поддержкой наставников и реальными проектами, которые остаются в резюме. Этот репозиторий — один из таких проектов.
