DO $migration$
DECLARE
  target regprocedure;
  definition text;
  updated text;
  old_cut constant text := 'v_minutes:=40; v_price:=40;';
  new_cut constant text := 'v_minutes:=40; v_price:=50;';
  old_combo constant text := 'v_minutes:=70; v_price:=55;';
  new_combo constant text := 'v_minutes:=70; v_price:=65;';
BEGIN
  FOREACH target IN ARRAY ARRAY[
    'private.wm_reserve(text,date,time,text)'::regprocedure,
    'private.wm_reserve_with_contact(text,date,time,text,text,text)'::regprocedure
  ] LOOP
    definition := pg_get_functiondef(target);
    IF position(new_cut IN definition) > 0 AND position(new_combo IN definition) > 0 THEN
      CONTINUE;
    END IF;

    IF cardinality(string_to_array(definition, old_cut)) <> 2
       OR cardinality(string_to_array(definition, old_combo)) <> 2 THEN
      RAISE EXCEPTION 'Unexpected WM booking prices in %', target;
    END IF;

    updated := replace(replace(definition, old_cut, new_cut), old_combo, new_combo);
    EXECUTE updated;
  END LOOP;
END;
$migration$;
