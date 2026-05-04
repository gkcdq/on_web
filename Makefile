include .env

export NODE_OPTIONS=--max-old-space-size=512

all:
	npm run dev

stop:
	-fuser -k $(FRONT_PORT)/tcp || true
	-fuser -k $(BACK_PORT)/tcp || true