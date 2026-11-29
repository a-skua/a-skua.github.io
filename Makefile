PORT ?= 3000

.PHONY: serve
serve:
	PORT=$(PORT) docker compose up

.PHONY: down
down:
	docker compose down

.PHONY: build
build:
	docker compose run --rm node sh -c "npm ci --ignore-scripts && npm run build"

NEW_DIR := blog/$(shell date '+%Y-%m-%d_%Y%m%d%H%M%S')

.PHONY: new
new:
	mkdir $(NEW_DIR)
	TITLE='$(TITLE)' php ./_bin/template.php > $(NEW_DIR)/index.md
	@echo "created: $(NEW_DIR)/index.md"

# TODO
.PHONY: convert
convert:
	magick mogrify -verbose -strip -resize 800x800\> -quality 90 -define png:color-type=2 *.png
