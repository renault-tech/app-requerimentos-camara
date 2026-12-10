-- Numeração por ano: o número passa a ser "NNN-AAAA" (ex.: 001-2026), recomeçando todo ano.
-- O ano faz parte do texto, então o UNIQUE (numero) existente já vale por ano. Aditiva:
-- só reescreve os 36 números atuais (apenas dígitos) e passa a exigir o formato nos novos.
update requerimentos.requerimentos
   set numero = lpad(numero, 3, '0') || '-' || extract(year from recebido_em)::int
 where numero ~ '^[0-9]+$';

alter table requerimentos.requerimentos
  add constraint requerimentos_numero_formato check (numero ~ '^[0-9]{3,}-[0-9]{4}$') not valid;
