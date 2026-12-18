.PHONY: build test demo grafico serve assets check clean
build:
	./bin/ara1997 --version
test:
	node --test tests/*.test.ts
demo:
	./bin/ara1997 demo
grafico:
	./bin/ara1997 grafico assets/grafico.svg
serve:
	./bin/ara1997 serve
assets:
	python3 tools/make_assets.py
check: test
	./bin/ara1997 grafico /tmp/ara1997-grafico-check.svg
	diff assets/grafico.svg /tmp/ara1997-grafico-check.svg
	./bin/ara1997 demo > /dev/null
	./bin/ara1997 feast exemplo/feast.json > /dev/null
clean:
	rm -rf target node_modules dist __pycache__ tools/__pycache__ bin/.ara*-bin
	find . -name __pycache__ -type d -prune -exec rm -rf {} +
