
## Número do requerimento por ano (10/12/2026)

O número é sempre `NNN-AAAA` (ex.: `001-2026`; em 2027 recomeça em `001-2027`). O ano faz parte do texto, então o `UNIQUE (numero)` já vale por ano. `normalizarNumero` (`src/lib/requerimentos/numero.ts`, testada) padroniza o que a pessoa digita ("1", "1/2026", "001 - 2026"; sem ano usa o ano do recebimento) em `criarRequerimento`; a ordenação da lista é por ano e depois número (`compararNumeros`). Migration `20261210000000`: os 36 números antigos (só dígitos) viraram `NNN-2026` e o CHECK `requerimentos_numero_formato` (NOT VALID) exige o formato nos novos. A RPC `criar_requerimento` não mudou.
