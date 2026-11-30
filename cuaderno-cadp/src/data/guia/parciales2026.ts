import type { Ejercicio } from "../types";

/** Parciales 2026 */
export const parciales2026: Ejercicio[] = [
  {
    grupo: "Parciales 2026", ref: "2026 · Redictado · T2", titulo: "SMN: temperaturas por ciudad",
    enunciado: "El Servicio Meteorológico Nacional (SMN) necesita un programa para administrar información de temperaturas registradas durante el 2025 en Argentina. El SMN dispone de una estructura donde tiene almacenada la siguiente información para cada ciudad del país: nombre, provincia a la que pertenece (1..23) y temperatura promedio registrada para cada mes del año (en grados). La estructura se encuentra ordenada por nombre de ciudad. Se pide:\nA) Incorporar a la estructura disponible una nueva ciudad con sus 12 temperaturas promedio. La información debe leerse desde teclado, y se debe conservar el orden de la estructura.\nB) Informar el código de la provincia con mayor cantidad de ciudades que registran temperatura promedio inferior a 15 grados en el mes de diciembre.\nC) Informar el nombre de aquellas ciudades que registran temperatura promedio superior a 25 grados en a lo sumo 2 meses del año.",
    pista: "La lista que se dispone está ordenada por nombre: \"conservar el orden\" es insertar ordenado. Cada ciudad guarda sus 12 temperaturas en un vector [1..12] (diciembre es temps[12]). B y C salen de un solo recorrido: un vector contador [1..23] para B y, por ciudad, contar los meses de más de 25 grados para C.",
    sol: `{ Para poder probarlo, la lista que se dispone se carga con un módulo
  marcado "se dispone": en el parcial no se escribe. }
program SMN;
const
  CANT_PROV = 23;
  CANT_MESES = 12;
type
  str40 = string[40];
  rangoProv = 1..CANT_PROV;
  rangoMes = 1..CANT_MESES;
  vTemps = array [rangoMes] of real;
  ciudad = record
    nombre : str40;
    provincia : rangoProv;
    temps : vTemps;
  end;
  lista = ^nodo;
  nodo = record
    dato : ciudad;
    sig : lista;
  end;
  vContador = array [rangoProv] of integer;

procedure leerCiudad(var c : ciudad);
var m : rangoMes;
begin
  readln(c.nombre);
  readln(c.provincia);
  for m := 1 to CANT_MESES do read(c.temps[m]);
  readln;
end;

{ A) inserta manteniendo el orden por nombre }
procedure insertarOrdenado(var L : lista; c : ciudad);
var nue, ant, act : lista;
begin
  new(nue);
  nue^.dato := c;
  ant := L;
  act := L;
  while (act <> nil) and (act^.dato.nombre < c.nombre) do begin
    ant := act;
    act := act^.sig;
  end;
  if (act = L) then L := nue
  else ant^.sig := nue;
  nue^.sig := act;
end;

{ ---- se dispone: solo para poder probarlo. Lee la cantidad de
       ciudades y cada ciudad ---- }
procedure cargarLista(var L : lista);
var
  c : ciudad;
  i, n : integer;
begin
  L := nil;
  readln(n);
  for i := 1 to n do begin
    leerCiudad(c);
    insertarOrdenado(L, c);
  end;
end;

function mesesCalidos(v : vTemps) : integer;
var
  m : rangoMes;
  cant : integer;
begin
  cant := 0;
  for m := 1 to CANT_MESES do
    if (v[m] > 25) then cant := cant + 1;
  mesesCalidos := cant;
end;

{ B) y C) en un solo recorrido }
procedure procesar(L : lista);
var
  cont : vContador;
  p, pMax : rangoProv;
begin
  for p := 1 to CANT_PROV do cont[p] := 0;
  writeln('C) Ciudades con a lo sumo 2 meses de más de 25 grados:');
  while (L <> nil) do begin
    if (L^.dato.temps[12] < 15) then
      cont[L^.dato.provincia] := cont[L^.dato.provincia] + 1;
    if (mesesCalidos(L^.dato.temps) <= 2) then
      writeln('   ', L^.dato.nombre);
    L := L^.sig;
  end;
  pMax := 1;
  for p := 2 to CANT_PROV do
    if (cont[p] > cont[pMax]) then pMax := p;
  writeln('B) Provincia con más ciudades de menos de 15 grados en diciembre: ', pMax);
end;

var
  L : lista;
  c : ciudad;
begin
  cargarLista(L);           { se dispone }
  leerCiudad(c);            { A }
  insertarOrdenado(L, c);
  procesar(L);
end.`,
    entrada: "4\nUshuaia\n23\n1 2 3 4 5 6 7 8 9 10 11 9\nRosario\n21\n27 26 24 20 16 13 12 14 16 20 23 26\nBariloche\n16\n18 17 14 10 6 3 2 4 7 10 13 14\nSalta\n17\n26 25 24 20 17 13 13 15 18 22 24 26\nRio Gallegos\n23\n14 13 11 7 3 1 1 2 5 8 11 13",
  },
];
