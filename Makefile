.PHONY: build test demo grafico serve assets check clean
build:
	./bin/ara1625 --version
test:
	node --test tests/*.test.ts
demo:
	./bin/ara1625 demo
grafico:
	./bin/ara1625 grafico assets/grafico.svg
serve:
	./bin/ara1625 serve
assets:
	python3 tools/make_assets.py
check: test
	./bin/ara1625 grafico /tmp/ara1625-grafico-check.svg
	diff assets/grafico.svg /tmp/ara1625-grafico-check.svg
	./bin/ara1625 demo > /dev/null
	./bin/ara1625 atlas exemplo/exemplo.json > /dev/null
clean:
	rm -rf node_modules dist __pycache__ tools/__pycache__
