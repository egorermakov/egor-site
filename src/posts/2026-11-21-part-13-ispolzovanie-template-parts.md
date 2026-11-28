---
title: "Часть 13: Использование Template Parts"
metatitle: "Template Parts в WordPress: get_template_part — часть 13"
metadescription: "Как вынести повторяющуюся разметку в отдельные файлы и подключать ее в разных шаблонах, чтобы не дублировать код."
tags:
  - WordPress
  - PHP
  - Классические темы
---

В предыдущих частях я добавил сайдбар и настроил подключение виджетов. Теперь займусь Template Parts. Они позволяют выносить повторяющиеся фрагменты разметки в отдельные файлы и подключать их в разных шаблонах темы.

## Создание папки template-parts

В корне темы My Theme создам папку `template-parts`. В ней будут храниться отдельные части шаблонов, которые можно использовать в разных файлах темы.

Для начала создам файл `content.php`:

```text
my-theme/
├──  template-parts/
│   └── content.php
├──  archive.php
├──  footer.php
├──  functions.php
├──  header.php
├──  index.php
├──  page.php
├──  sidebar.php
├──  single.php
└──  style.css
```

## Перенос разметки записи

Открою `index.php` и найду разметку, отвечающую за вывод одной записи внутри The Loop:

```php
<article <?php post_class(); ?>>
	<h2>
		<a href="<?php the_permalink(); ?>">
			<?php the_title(); ?>
		</a>
	</h2>

	<p><?php echo get_the_date(); ?></p>

	<!-- Миниатюра записи -->
	<?php if (has_post_thumbnail()) : ?>
		<div class="entry-thumbnail">
			<?php the_post_thumbnail('medium'); ?>
		</div>
	<?php endif; ?>

	<?php the_excerpt(); ?>
</article>
```

Перенесу этот код в `template-parts/content.php`.

Теперь вместо него в `index.php` оставлю вызов `get_template_part()`:

```php
<?php if ( have_posts() ) : ?>

    <?php while ( have_posts() ) : the_post(); ?>

        <?php get_template_part( 'template-parts/content' ); ?>

    <?php endwhile; ?>

    <?php the_posts_pagination(); ?>

<?php endif; ?>
```

Функция `get_template_part()` подключает указанный файл относительно корня темы. При этом текущий контекст WordPress сохраняется, поэтому внутри `content.php` по-прежнему доступны функции для вывода данных текущей записи.

## Использование Template Parts в других шаблонах

Теперь такой же вызов можно добавить в `archive.php`, где выводится список записей:

```php
<?php while ( have_posts() ) : the_post(); ?>

    <?php get_template_part( 'template-parts/content' ); ?>

<?php endwhile; ?>
```

Таким образом, разметка записи хранится в одном месте. Если мне захочется изменить ее оформление, достаточно будет отредактировать `content.php`, и изменения применятся во всех шаблонах, где он подключен.

## Проверка работы

Открою главную страницу и страницу архива категорий. Проверю, что записи отображаются как прежде, а разметка загружается из `template-parts/content.php`.

Теперь повторяющиеся фрагменты разметки вынесены в отдельные файлы. Это упрощает структуру темы и позволяет не дублировать один и тот же код в разных шаблонах.

В следующей части займусь иерархией шаблонов WordPress и созданием страницы 404.

Следующая часть: [Иерархия шаблонов WordPress и создание страницы 404](/posts/part-14-ierarkhiya-shablonov-wordpress-i-stranitsa-404/)