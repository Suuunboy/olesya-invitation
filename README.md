# Для Олеси

Итоговый вариант — [«Алая лента»](index.html). Для отправки Олесе используйте [автономный HTML-файл](ready/Olesya-ribbon.html). В [галерее](demo.html) остались другие варианты и описание сюрприза.

## Готовые открытки

В папке [ready](ready/) каждая открытка собрана в один файл. Выберите один и откройте в браузере. Интернет не требуется. На некоторых телефонах встроенный просмотрщик вложений не исполняет скрипты. В таком случае используйте браузер.

- [Снежные объятия](ready/Olesya-snow.html)
- [Наше созвездие](ready/Olesya-night.html)
- [Алая лента](ready/Olesya-ribbon.html)

## GitHub Pages

[Открыть приглашение](https://suuunboy.github.io/olesya-invitation/)

При каждом пуше в `main` [GitHub Actions](https://github.com/Suuunboy/olesya-invitation/actions/workflows/pages.yml) запускает `node pack.cjs` и публикует только `ready/Olesya-ribbon.html` под именем `index.html`. Для повторной публикации можно вручную запустить **Publish invitation** на ветке `main`.

Галерея и другие варианты остаются в публичном репозитории. Чтобы сохранить сюрприз, отправьте Олесе ссылку на приглашение. Сайт не собирает ответы и ничего не отправляет.

## Редактирование

Тексты живут в `index.html`, поведение — в `story.js`, оформление — в `style.css` и `fonts.css`. После правок выполните `node pack.cjs` в папке проекта, чтобы обновить все три самостоятельных файла. Сторонние зависимости для сборки не нужны.

Для локального просмотра откройте `index.html`. По умолчанию открывается «Алая лента». Параметр `?style=night` включает ночную тему, `?style=snow` — вариант с медвежатами.

## Материалы

Афиша пользователя сохранена без изменений как [assets/gift.png](assets/gift.png). В приглашении использованы дата 15 мая, площадка VK Stadium и город Москва. Год и время не указаны. В тексте предполагаются два билета. Самих билетов в файле нет.

Музыка [assets/winter.mp3](assets/winter.mp3) создана с помощью Sound. Использованы локальные шрифты Cormorant Garamond, Marck Script, Manrope и Great Vibes. Лицензии сохранены в папке `assets` и внутри автономных файлов.

## Иллюстрации и запросы

Иллюстрации созданы встроенным инструментом ImageGen. Для сайта изображения сохранены в формате WebP. Ниже приведены полные запросы.

### [assets/bears.webp](assets/bears.webp)

Use case: illustration-story. A high quality isolated romantic illustration for a luxury winter holiday greeting card on transparent background. A single vignette of TWO round, fluffy white polar bear cubs sitting close together, gently cuddling cheek to cheek, both with closed sweet smiling eyes and little black noses and rosy cheeks, embracing with their paws. One on the left slightly taller wears a bright rich cranberry-red knitted scarf, one on the right wears a matching red cable knit beanie with a fluffy white pom-pom, their little round ears and soft paws visible. Exactly one small hand painted bright red floating heart just above their touching heads. They sit on a tiny soft patch of white snow with a subtle pink shadow fading into transparency. Front view. Style of beautifully illustrated vintage european children's book watercolor and gouache with delicate colored pencil fur strokes, tactile fluffy white fur with warm ivory shadows, delicate warm taupe fine outlines, very cute, cozy, clean silhouette, detailed yet simple, expressive, romantic. Landscape 3:2, fill the frame with this centered vignette with very little transparent margin but keep everything fully visible. No background, no trees or landscape, no border, no typography, no lettering, no other elements, no drop shadow, not a photograph, not 3D.

### [assets/forest.webp](assets/forest.webp)

Use case: illustration-story. Create a landscape ultra wide 16:9 winter fairytale landscape as the very minimal background of an elegant vintage holiday card. Exquisitely detailed hand painted watercolor on lightly grained warm pink paper. A hazy pastel pale peachy blush pink sky fading to near ivory blush at the center, with very subtle scattered white small snow flecks. Reserve the entire center and upper 75% of canvas as BLANK LIGHT BLUSH SKY, lots of open space. At the extreme left and extreme right edges, paint gorgeous groups of tall, fluffy, snow-laden fir trees in muted dusty rose and warm mauve watercolor, heavily frosted with white snow, cropped off left and right by the edges. Tallest fir at left starts halfway up canvas, on right starts at 60%. On each side, smaller and paler fir trees fade into the distance towards middle leaving a large open space in central 55%. Layered gentle snowy white rolling hills right along bottom edge dipping low in middle. Ethereal soft light, subtle touches of glowing warm little golden fairy lights in a few of the nearest firs, romantic, very high end illustration on a pastel pink paper Christmas card. Strict limited palette of warm airy ballet pink, muted raspberry pinks, and white snow. No text, no characters, no houses, no sun, no moon, no border, no objects in middle, no blue or green.

### [assets/night.webp](assets/night.webp)

Use case: illustration-story. A cinematic, magical, richly painted winter landscape wallpaper for a romantic New Year's night. Wide 16:9 full bleed. At the bottom a frozen blue snowy Alpine lake, in the far distance on the lower LEFT a tiny charming village with snow-covered pitched roofs and warmly glowing honey windows, soft luminous reflections on the ice, snow-covered firs framing the extreme edges, layers of distant misty indigo mountains extending along the bottom 20 percent only, just a few lights on the bottom right among snowy trees. Vast majestic very dark deep midnight navy sky with tiny delicate golden stars and wisps of blue glimmering Milky Way stardust arc across the upper left corner. A single elegant tiny pale gold crescent moon in the top RIGHT quadrant. Leave ample dark negative space all across the center for text to be added later. Painterly, exquisite gouache illustration with subtle film grain, romantic picture book winter wonderland, cinematic lighting, atmospheric depth, snow glistening, refined boutique quality, navy blue with touches of icy cobalt and golden amber. No people, no graphics, no typography or lettering, no watermark.

### [assets/bow.webp](assets/bow.webp)

Use case: product-mockup. Studio macro photograph of a single sumptuous deep cherry red silk satin gift bow with 2 luxurious wide loops tied at the center and 2 flowing, loose ribbon ends gently curling off toward the sides. Isolated on transparent background, front view straight on, perfectly centered and fully visible, horizontally wide landscape 3:2 crop with minimal transparent margin. Sculptural rich glossy red tones with luminous highlights and oxblood shadow, softly lit diffused studio lights, rich smooth silky texture, fashion editorial art direction. The only object is a classic handmade romantic red holiday gift bow. No box, no paper, no text, no scenery, no background, no drop shadow.
