import { useState, useCallback } from "react";

const BLS = {
  // ── FLEISCH & GEFLÜGEL ──────────────────────────────────────────
  "Hackfleisch Rind 20%":          { kcal: 190, p: 17.0, f: 13.5, kh: 0.0 },
  "Hackfleisch Rind 10%":          { kcal: 140, p: 19.0, f:  7.0, kh: 0.0 },
  "Hackfleisch gemischt 20%":      { kcal: 190, p: 17.0, f: 13.5, kh: 0.0 },
  "Hackfleisch gemischt 15%":      { kcal: 165, p: 18.0, f: 10.5, kh: 0.0 },
  "Hackfleisch Schwein":           { kcal: 215, p: 16.0, f: 17.0, kh: 0.0 },
  "Rindersteak (roh)":             { kcal: 142, p: 21.0, f:  6.0, kh: 0.0 },
  "Rinderfilet":                   { kcal: 136, p: 22.0, f:  5.0, kh: 0.0 },
  "Rindergulasch (roh)":           { kcal: 118, p: 20.5, f:  3.5, kh: 0.0 },
  "Rinderbrust (roh)":             { kcal: 160, p: 19.0, f:  9.0, kh: 0.0 },
  "Schweinefilet":                 { kcal: 109, p: 22.0, f:  2.0, kh: 0.0 },
  "Schweinekotelett (roh)":        { kcal: 172, p: 19.5, f: 10.5, kh: 0.0 },
  "Schweinebauch (roh)":           { kcal: 370, p: 13.0, f: 35.0, kh: 0.0 },
  "Lammhack":                      { kcal: 235, p: 16.5, f: 18.5, kh: 0.0 },
  "Lammkeule (roh)":               { kcal: 162, p: 18.5, f:  9.5, kh: 0.0 },
  "Hähnchenbrust (roh)":           { kcal: 110, p: 23.0, f:  1.5, kh: 0.0 },
  "Hähnchenbrust (gekocht)":       { kcal: 150, p: 31.0, f:  2.5, kh: 0.0 },
  "Hähnchenkeule (roh, ohne Haut)":{ kcal: 125, p: 19.5, f:  5.0, kh: 0.0 },
  "Hähnchenkeule (roh, mit Haut)": { kcal: 185, p: 17.5, f: 12.5, kh: 0.0 },
  "Hähnchen Flügel (roh)":         { kcal: 202, p: 18.0, f: 14.0, kh: 0.0 },
  "Hähnchen ganz (roh)":           { kcal: 170, p: 18.0, f: 10.5, kh: 0.0 },
  "Truthahn / Pute Brust (roh)":   { kcal: 107, p: 22.5, f:  1.5, kh: 0.0 },
  "Pute Hackfleisch":              { kcal: 130, p: 19.0, f:  6.0, kh: 0.0 },
  "Türkei Hackfleisch":            { kcal: 130, p: 19.0, f:  6.0, kh: 0.0 },
  "Ente Brust (roh, ohne Haut)":   { kcal: 140, p: 21.0, f:  6.0, kh: 0.0 },
  "Speck / Bacon":                 { kcal: 420, p: 12.5, f: 42.0, kh: 0.0 },
  "Schinken gekocht (mager)":      { kcal: 107, p: 18.5, f:  3.5, kh: 0.5 },
  "Salami":                        { kcal: 380, p: 18.0, f: 33.0, kh: 1.5 },
  "Chorizo":                       { kcal: 455, p: 19.0, f: 42.0, kh: 1.0 },
  "Bratwurst (roh)":               { kcal: 295, p: 14.0, f: 26.0, kh: 1.0 },
  "Leberwurst":                    { kcal: 326, p: 13.5, f: 29.5, kh: 1.5 },
  // ── FISCH & MEERESFRÜCHTE ───────────────────────────────────────
  "Lachs (roh)":                   { kcal: 208, p: 20.0, f: 13.5, kh: 0.0 },
  "Lachs (geräuchert)":            { kcal: 179, p: 22.5, f: 10.0, kh: 0.0 },
  "Thunfisch (Dose, in Wasser)":   { kcal:  97, p: 22.5, f:  0.5, kh: 0.0 },
  "Thunfisch (Dose, in Öl)":       { kcal: 198, p: 22.5, f: 12.0, kh: 0.0 },
  "Thunfisch (roh)":               { kcal: 136, p: 23.5, f:  4.5, kh: 0.0 },
  "Kabeljau / Dorsch (roh)":       { kcal:  82, p: 18.0, f:  0.7, kh: 0.0 },
  "Tilapia (roh)":                 { kcal:  96, p: 20.0, f:  1.7, kh: 0.0 },
  "Pangasius (roh)":               { kcal:  83, p: 15.0, f:  2.5, kh: 0.0 },
  "Forelle (roh)":                 { kcal: 119, p: 20.0, f:  4.0, kh: 0.0 },
  "Hering (roh)":                  { kcal: 158, p: 18.0, f:  9.5, kh: 0.0 },
  "Makrele (roh)":                 { kcal: 205, p: 19.0, f: 13.5, kh: 0.0 },
  "Garnelen (roh)":                { kcal:  71, p: 15.5, f:  0.7, kh: 0.0 },
  "Garnelen (gekocht)":            { kcal:  99, p: 21.0, f:  1.0, kh: 0.0 },
  "Muscheln (roh)":                { kcal:  86, p: 12.0, f:  2.5, kh: 3.5 },
  "Tintenfisch (roh)":             { kcal:  82, p: 15.5, f:  1.0, kh: 2.5 },
  // ── GETREIDE, PASTA & KOHLENHYDRATE ────────────────────────────
  "Nudeln (roh)":                  { kcal: 356, p: 12.5, f:  1.5, kh: 70.0, kochfaktor: 2.3 },
  "Vollkornnudeln (roh)":          { kcal: 337, p: 13.5, f:  2.5, kh: 63.0, kochfaktor: 2.3 },
  "Spaghetti (roh)":               { kcal: 356, p: 12.5, f:  1.5, kh: 70.0, kochfaktor: 2.3 },
  "Penne (roh)":                   { kcal: 356, p: 12.5, f:  1.5, kh: 70.0, kochfaktor: 2.3 },
  "Reis Basmati (roh)":            { kcal: 350, p:  7.5, f:  0.5, kh: 77.0, kochfaktor: 2.5 },
  "Reis (roh)":                    { kcal: 349, p:  7.0, f:  0.6, kh: 77.0, kochfaktor: 2.5 },
  "Vollkornreis (roh)":            { kcal: 341, p:  7.5, f:  2.5, kh: 70.0, kochfaktor: 2.5 },
  "Jasminreis (roh)":              { kcal: 349, p:  7.0, f:  0.5, kh: 77.5, kochfaktor: 2.5 },
  "Reis (gekocht)":                { kcal: 130, p:  2.7, f:  0.3, kh: 28.0 },
  "Couscous (roh)":                { kcal: 376, p: 13.0, f:  0.6, kh: 77.0, kochfaktor: 1.8 },
  "Bulgur (roh)":                  { kcal: 342, p: 11.5, f:  1.3, kh: 68.0, kochfaktor: 2.0 },
  "Quinoa (roh)":                  { kcal: 368, p: 14.0, f:  6.0, kh: 57.0, kochfaktor: 2.8 },
  "Haferflocken":                  { kcal: 372, p: 13.5, f:  7.0, kh: 59.0 },
  "Dinkel (roh)":                  { kcal: 338, p: 14.5, f:  2.5, kh: 60.0, kochfaktor: 2.2 },
  "Graupen / Perlgerste (roh)":    { kcal: 352, p: 10.0, f:  2.0, kh: 70.0, kochfaktor: 3.0 },
  "Hirse (roh)":                   { kcal: 378, p: 11.0, f:  4.0, kh: 70.0, kochfaktor: 2.5 },
  "Kartoffel":                     { kcal:  77, p:  2.0, f:  0.1, kh: 17.0 },
  "Süßkartoffel":                  { kcal:  86, p:  1.6, f:  0.1, kh: 20.0 },
  "Süßkartoffel (gekocht)":        { kcal:  76, p:  1.4, f:  0.1, kh: 17.5 },
  "Kartoffel (gekocht)":           { kcal:  77, p:  1.9, f:  0.1, kh: 17.0 },
  "Weißbrot":                      { kcal: 265, p:  8.0, f:  2.0, kh: 53.0 },
  "Vollkornbrot":                  { kcal: 218, p:  8.5, f:  2.5, kh: 40.0 },
  "Toastbrot":                     { kcal: 255, p:  7.5, f:  2.5, kh: 49.0 },
  "Tortilla (Weizen)":             { kcal: 306, p:  8.0, f:  7.0, kh: 52.0 },
  "Pita Brot":                     { kcal: 275, p:  9.0, f:  1.5, kh: 55.0 },
  "Weizenmehl Typ 405":            { kcal: 348, p: 10.0, f:  1.0, kh: 72.0 },
  "Weizenmehl Typ 550":            { kcal: 341, p: 11.5, f:  1.5, kh: 69.0 },
  "Maismehl":                      { kcal: 361, p:  8.5, f:  3.5, kh: 73.0 },
  // ── HÜLSENFRÜCHTE ───────────────────────────────────────────────
  "Linsen rot (roh)":              { kcal: 341, p: 24.0, f:  1.5, kh: 54.0, kochfaktor: 2.0 },
  "Linsen (roh)":                  { kcal: 321, p: 23.0, f:  1.5, kh: 50.0, kochfaktor: 2.0 },
  "Linsen grün (roh)":             { kcal: 310, p: 24.0, f:  1.0, kh: 48.0, kochfaktor: 2.5 },
  "Kichererbsen (roh)":            { kcal: 364, p: 19.5, f:  6.0, kh: 55.0, kochfaktor: 2.5 },
  "Kichererbsen (Dose)":           { kcal: 139, p:  8.0, f:  2.5, kh: 19.5 },
  "Kidneybohnen (roh)":            { kcal: 333, p: 22.5, f:  1.5, kh: 53.0, kochfaktor: 2.5 },
  "Kidneybohnen (Dose)":           { kcal:  91, p:  6.0, f:  0.5, kh: 14.0 },
  "Schwarze Bohnen (Dose)":        { kcal:  91, p:  6.5, f:  0.5, kh: 13.5 },
  "Weiße Bohnen (Dose)":           { kcal:  95, p:  6.5, f:  0.5, kh: 14.5 },
  "Erbsen (tiefgekühlt)":          { kcal:  81, p:  5.5, f:  0.5, kh: 11.5 },
  "Erbsen (Dose)":                 { kcal:  81, p:  5.0, f:  0.5, kh: 12.0 },
  "Edamame (gegart)":              { kcal: 121, p: 11.0, f:  5.5, kh:  8.5 },
  "Sojabohnen (roh)":              { kcal: 416, p: 36.5, f: 19.5, kh: 30.0, kochfaktor: 2.2 },
  "Tofu (natur)":                  { kcal:  76, p:  8.5, f:  4.5, kh:  0.5 },
  "Tofu (fest)":                   { kcal:  83, p:  9.5, f:  4.5, kh:  2.0 },
  // ── GEMÜSE ──────────────────────────────────────────────────────
  "Zwiebel":                       { kcal:  41, p:  1.2, f:  0.1, kh:  8.7 },
  "Rote Zwiebel":                  { kcal:  40, p:  1.0, f:  0.1, kh:  9.0 },
  "Frühlingszwiebel":              { kcal:  32, p:  1.8, f:  0.2, kh:  5.0 },
  "Knoblauch":                     { kcal: 135, p:  6.0, f:  0.5, kh: 26.0 },
  "Ingwer (frisch)":               { kcal:  80, p:  1.8, f:  0.8, kh: 16.0 },
  "Paprika rot":                   { kcal:  31, p:  1.0, f:  0.3, kh:  5.0 },
  "Paprika gelb":                  { kcal:  27, p:  1.0, f:  0.2, kh:  5.0 },
  "Paprika grün":                  { kcal:  20, p:  0.9, f:  0.2, kh:  3.5 },
  "Tomate frisch":                 { kcal:  18, p:  0.9, f:  0.2, kh:  3.0 },
  "Kirschtomaten":                 { kcal:  20, p:  0.9, f:  0.2, kh:  3.5 },
  "Tomatenmark":                   { kcal:  82, p:  4.5, f:  0.5, kh: 14.0 },
  "Tomatenpassata":                { kcal:  24, p:  1.5, f:  0.2, kh:  3.7 },
  "Gehackte Tomaten (Dose)":       { kcal:  25, p:  1.2, f:  0.2, kh:  3.7 },
  "Zucchini":                      { kcal:  17, p:  1.2, f:  0.3, kh:  2.0 },
  "Aubergine":                     { kcal:  25, p:  1.0, f:  0.2, kh:  4.0 },
  "Spinat (frisch)":               { kcal:  23, p:  2.9, f:  0.4, kh:  1.0 },
  "Spinat (TK)":                   { kcal:  19, p:  2.5, f:  0.3, kh:  0.7 },
  "Brokkoli":                      { kcal:  34, p:  3.5, f:  0.4, kh:  3.5 },
  "Blumenkohl":                    { kcal:  25, p:  2.0, f:  0.3, kh:  3.0 },
  "Karotte":                       { kcal:  41, p:  1.0, f:  0.2, kh:  8.5 },
  "Sellerie (Staudensellerie)":    { kcal:  16, p:  0.7, f:  0.2, kh:  2.5 },
  "Knollensellerie":               { kcal:  42, p:  1.5, f:  0.3, kh:  8.0 },
  "Lauch / Porree":                { kcal:  31, p:  1.5, f:  0.3, kh:  4.5 },
  "Mais (Dose)":                   { kcal:  82, p:  2.8, f:  1.0, kh: 14.0 },
  "Mais (frisch)":                 { kcal:  86, p:  3.0, f:  1.5, kh: 15.0 },
  "Pilze / Champignons":           { kcal:  22, p:  3.0, f:  0.3, kh:  1.5 },
  "Shiitake Pilze":                { kcal:  34, p:  2.5, f:  0.5, kh:  5.5 },
  "Kräuterseitlinge":              { kcal:  25, p:  2.0, f:  0.3, kh:  3.0 },
  "Weißkohl":                      { kcal:  25, p:  1.3, f:  0.2, kh:  4.5 },
  "Rotkohl":                       { kcal:  27, p:  1.5, f:  0.2, kh:  4.5 },
  "Grünkohl":                      { kcal:  49, p:  4.3, f:  1.0, kh:  5.0 },
  "Rosenkohl":                     { kcal:  43, p:  3.5, f:  0.5, kh:  6.0 },
  "Pak Choi":                      { kcal:  13, p:  1.5, f:  0.2, kh:  1.5 },
  "Gurke":                         { kcal:  12, p:  0.7, f:  0.1, kh:  1.8 },
  "Eisbergsalat":                  { kcal:  14, p:  0.9, f:  0.2, kh:  1.8 },
  "Rucola":                        { kcal:  25, p:  2.5, f:  0.5, kh:  2.0 },
  "Feldsalat":                     { kcal:  19, p:  2.0, f:  0.4, kh:  1.5 },
  "Rote Bete":                     { kcal:  43, p:  1.6, f:  0.1, kh:  9.5 },
  "Spargel (grün)":                { kcal:  20, p:  2.2, f:  0.2, kh:  2.0 },
  "Spargel (weiß)":                { kcal:  17, p:  1.8, f:  0.1, kh:  2.0 },
  "Artischocke":                   { kcal:  53, p:  3.3, f:  0.2, kh: 10.5 },
  "Fenchel":                       { kcal:  31, p:  1.3, f:  0.2, kh:  5.5 },
  "Kohlrabi":                      { kcal:  27, p:  1.8, f:  0.2, kh:  4.0 },
  "Rettich":                       { kcal:  16, p:  1.0, f:  0.1, kh:  2.5 },
  "Kürbis (Hokkaido)":             { kcal:  41, p:  1.8, f:  0.1, kh:  8.5 },
  "Kürbis (Butternut)":            { kcal:  45, p:  1.0, f:  0.1, kh: 10.5 },
  "Jalapeño":                      { kcal:  29, p:  0.9, f:  0.4, kh:  5.0 },
  "Chili (frisch)":                { kcal:  40, p:  1.9, f:  0.4, kh:  7.0 },
  "Avocado":                       { kcal: 160, p:  2.0, f: 15.0, kh:  2.0 },
  "Oliven (grün)":                 { kcal: 145, p:  1.0, f: 15.0, kh:  1.5 },
  "Oliven (schwarz)":              { kcal: 116, p:  0.8, f: 11.0, kh:  2.5 },
  "Kapern":                        { kcal:  23, p:  2.4, f:  0.9, kh:  1.7 },
  "Bambussprossen (Dose)":         { kcal:  27, p:  2.5, f:  0.3, kh:  3.0 },
  "Pak Choi (frisch)":             { kcal:  13, p:  1.5, f:  0.2, kh:  1.5 },
  "Sojasprossen":                  { kcal:  30, p:  3.0, f:  0.2, kh:  3.5 },
  // ── OBST ────────────────────────────────────────────────────────
  "Apfel":                         { kcal:  54, p:  0.3, f:  0.1, kh: 13.5 },
  "Banane":                        { kcal:  89, p:  1.1, f:  0.3, kh: 20.5 },
  "Orange":                        { kcal:  47, p:  0.9, f:  0.1, kh: 10.5 },
  "Zitrone":                       { kcal:  29, p:  1.0, f:  0.3, kh:  5.0 },
  "Limette":                       { kcal:  30, p:  0.7, f:  0.2, kh:  7.0 },
  "Erdbeeren":                     { kcal:  32, p:  0.7, f:  0.3, kh:  6.5 },
  "Blaubeeren":                    { kcal:  57, p:  0.7, f:  0.3, kh: 13.0 },
  "Mango":                         { kcal:  60, p:  0.8, f:  0.4, kh: 13.5 },
  "Ananas":                        { kcal:  50, p:  0.5, f:  0.1, kh: 12.0 },
  "Trauben":                       { kcal:  69, p:  0.6, f:  0.2, kh: 17.0 },
  "Wassermelone":                  { kcal:  30, p:  0.6, f:  0.1, kh:  7.0 },
  // ── MILCHPRODUKTE & EIER ────────────────────────────────────────
  "Ei (Hühnerei, roh)":            { kcal: 143, p: 12.5, f:  9.5, kh:  0.8 },
  "Eiweiß":                        { kcal:  52, p: 11.0, f:  0.2, kh:  0.7 },
  "Eigelb":                        { kcal: 352, p: 16.0, f: 32.0, kh:  0.5 },
  "Milch 3,5%":                    { kcal:  64, p:  3.3, f:  3.5, kh:  4.7 },
  "Milch 1,5%":                    { kcal:  47, p:  3.4, f:  1.5, kh:  4.8 },
  "Vollmilch":                     { kcal:  64, p:  3.3, f:  3.6, kh:  4.7 },
  "Hafermilch":                    { kcal:  46, p:  1.0, f:  1.5, kh:  7.0 },
  "Sojamilch":                     { kcal:  39, p:  3.3, f:  1.7, kh:  2.5 },
  "Mandelmilch (ungesüßt)":        { kcal:  15, p:  0.5, f:  1.0, kh:  0.5 },
  "Griechischer Joghurt 0%":       { kcal:  57, p: 10.0, f:  0.2, kh:  3.5 },
  "Griechischer Joghurt 2%":       { kcal:  73, p:  8.5, f:  2.0, kh:  3.5 },
  "Griechischer Joghurt 10%":      { kcal: 133, p:  5.5, f: 10.0, kh:  3.5 },
  "Joghurt 0,1%":                  { kcal:  43, p:  4.3, f:  0.1, kh:  6.3 },
  "Joghurt 3,5%":                  { kcal:  62, p:  3.5, f:  3.5, kh:  4.8 },
  "Skyr":                          { kcal:  65, p: 11.0, f:  0.2, kh:  4.0 },
  "Quark Magerquark":              { kcal:  67, p: 12.5, f:  0.2, kh:  3.5 },
  "Quark 20% Fett":                { kcal: 106, p: 12.0, f:  4.5, kh:  3.5 },
  "Hüttenkäse":                    { kcal:  98, p: 11.5, f:  4.5, kh:  3.0 },
  "Ricotta":                       { kcal: 136, p:  9.0, f:  9.5, kh:  3.5 },
  "Frischkäse (Doppelrahm)":       { kcal: 342, p:  5.5, f: 34.0, kh:  3.0 },
  "Frischkäse (light)":            { kcal: 119, p:  9.0, f:  8.0, kh:  3.0 },
  "Mozzarella":                    { kcal: 248, p: 18.5, f: 19.5, kh:  0.5 },
  "Mozzarella (light)":            { kcal: 160, p: 19.0, f:  9.0, kh:  0.5 },
  "Feta":                          { kcal: 264, p: 14.0, f: 21.0, kh:  0.0 },
  "Feta light":                    { kcal: 180, p: 17.0, f: 12.0, kh:  0.0 },
  "Parmesan":                      { kcal: 392, p: 36.0, f: 26.0, kh:  0.0 },
  "Gouda":                         { kcal: 356, p: 25.0, f: 27.5, kh:  0.5 },
  "Edamer":                        { kcal: 330, p: 25.0, f: 25.5, kh:  0.5 },
  "Emmentaler":                    { kcal: 380, p: 29.0, f: 29.0, kh:  0.0 },
  "Cheddar":                       { kcal: 403, p: 25.0, f: 33.5, kh:  0.0 },
  "Halloumi":                      { kcal: 321, p: 24.5, f: 24.0, kh:  1.0 },
  "Sahne (30%)":                   { kcal: 300, p:  2.0, f: 30.0, kh:  3.0 },
  "Schmand":                       { kcal: 253, p:  2.5, f: 25.0, kh:  3.5 },
  "Saure Sahne":                   { kcal: 165, p:  2.7, f: 15.0, kh:  3.5 },
  "Crème fraîche":                 { kcal: 292, p:  2.0, f: 30.0, kh:  3.0 },
  "Butter":                        { kcal: 741, p:  0.7, f: 82.0, kh:  0.7 },
  // ── ÖLE & FETTE ─────────────────────────────────────────────────
  "Olivenöl":                      { kcal: 884, p:  0.0, f: 100.0, kh: 0.0 },
  "Sonnenblumenöl":                { kcal: 884, p:  0.0, f: 100.0, kh: 0.0 },
  "Rapsöl":                        { kcal: 884, p:  0.0, f: 100.0, kh: 0.0 },
  "Kokosöl":                       { kcal: 862, p:  0.0, f: 100.0, kh: 0.0 },
  "Sesamöl":                       { kcal: 884, p:  0.0, f: 100.0, kh: 0.0 },
  "Ghee":                          { kcal: 900, p:  0.0, f: 100.0, kh: 0.0 },
  "Mayonnaise":                    { kcal: 680, p:  1.5, f:  75.0, kh: 1.5 },
  "Margarine":                     { kcal: 719, p:  0.5, f:  80.0, kh: 0.5 },
  // ── NÜSSE & SAMEN ───────────────────────────────────────────────
  "Mandeln":                       { kcal: 579, p: 21.0, f: 50.0, kh: 10.0 },
  "Walnüsse":                      { kcal: 654, p: 15.0, f: 65.5, kh:  7.0 },
  "Cashews":                       { kcal: 553, p: 18.0, f: 44.0, kh: 27.0 },
  "Erdnüsse":                      { kcal: 567, p: 26.0, f: 49.0, kh: 10.0 },
  "Erdnussbutter":                 { kcal: 588, p: 25.0, f: 50.0, kh: 14.0 },
  "Haselnüsse":                    { kcal: 628, p: 15.0, f: 61.0, kh:  7.0 },
  "Pistazien":                     { kcal: 562, p: 20.0, f: 45.0, kh: 18.0 },
  "Pinienkerne":                   { kcal: 673, p: 14.0, f: 68.5, kh:  9.0 },
  "Sonnenblumenkerne":             { kcal: 584, p: 21.0, f: 51.5, kh: 11.5 },
  "Kürbiskerne":                   { kcal: 559, p: 30.0, f: 49.0, kh:  4.5 },
  "Leinsamen":                     { kcal: 534, p: 18.0, f: 42.0, kh: 10.0 },
  "Chiasamen":                     { kcal: 486, p: 16.5, f: 31.0, kh: 28.0 },
  "Sesam":                         { kcal: 573, p: 18.0, f: 49.5, kh: 12.0 },
  "Tahini (Sesammus)":             { kcal: 570, p: 17.0, f: 53.0, kh:  9.0 },
  // ── SAUCEN, WÜRZEN & KONDIMENTE ────────────────────────────────
  "Sojasauce":                     { kcal:  53, p:  8.0, f:  0.1, kh:  5.0 },
  "Fischsauce":                    { kcal:  35, p:  5.5, f:  0.0, kh:  3.5 },
  "Worcestershire Sauce":          { kcal:  78, p:  2.5, f:  0.0, kh: 18.0 },
  "Ketchup":                       { kcal: 111, p:  1.5, f:  0.1, kh: 26.5 },
  "Senf":                          { kcal:  66, p:  4.0, f:  3.5, kh:  5.0 },
  "Tabasco":                       { kcal:  12, p:  0.5, f:  0.2, kh:  1.0 },
  "Sriracha":                      { kcal:  93, p:  1.5, f:  0.5, kh: 20.0 },
  "Harissa":                       { kcal: 100, p:  2.5, f:  6.5, kh:  8.5 },
  "Pesto (Basilikum)":             { kcal: 440, p:  5.0, f: 44.0, kh:  6.0 },
  "Tomatensugo":                   { kcal:  47, p:  1.8, f:  1.5, kh:  6.5 },
  "Kokosmilch (Dose, voll)":       { kcal: 197, p:  2.0, f: 21.0, kh:  3.5 },
  "Kokosmilch (light)":            { kcal:  82, p:  1.0, f:  7.5, kh:  3.0 },
  "Brühe (Hühner, klar)":          { kcal:   9, p:  1.2, f:  0.3, kh:  0.5 },
  "Brühe (Rind, klar)":            { kcal:  10, p:  1.5, f:  0.3, kh:  0.5 },
  "Gemüsebrühe":                   { kcal:   6, p:  0.3, f:  0.1, kh:  1.0 },
  "Essig (Balsamico)":             { kcal:  88, p:  0.5, f:  0.0, kh: 21.0 },
  "Essig (Apfelessig)":            { kcal:  21, p:  0.0, f:  0.0, kh:  0.9 },
  "Zucker (weiß)":                 { kcal: 399, p:  0.0, f:  0.0, kh: 99.8 },
  "Honig":                         { kcal: 304, p:  0.5, f:  0.0, kh: 80.0 },
  "Ahornsirup":                    { kcal: 260, p:  0.0, f:  0.0, kh: 67.0 },
  // ── PROTEINPRODUKTE ─────────────────────────────────────────────
  "Whey Protein (Pulver)":         { kcal: 380, p: 75.0, f:  5.0, kh: 10.0 },
  "Casein Protein (Pulver)":       { kcal: 370, p: 77.0, f:  3.0, kh:  8.0 },
  "Proteinriegel (Durchschnitt)":  { kcal: 350, p: 30.0, f: 12.0, kh: 30.0 },
  "Tempeh":                        { kcal: 193, p: 20.5, f: 10.5, kh:  6.5 },
  "Seitan":                        { kcal: 143, p: 25.0, f:  2.0, kh:  5.0 },
  "Hühnerei (hartgekocht)":        { kcal: 155, p: 13.0, f: 11.0, kh:  1.0 },
  // ── SONSTIGES & WASSER ──────────────────────────────────────────
  "Wasser":                        { kcal:   0, p:  0.0, f:  0.0, kh:  0.0 },
  "Tomatenbrühe":                  { kcal:  15, p:  0.8, f:  0.1, kh:  2.5 },
  "Rotwein":                       { kcal:  85, p:  0.2, f:  0.0, kh:  2.5 },
  "Weißwein":                      { kcal:  82, p:  0.1, f:  0.0, kh:  2.5 },
};

const KOCHFAKTOREN = { "2.0": "×2.0", "2.1": "×2.1", "2.2": "×2.2", "2.3": "×2.3", "2.4": "×2.4", "2.5": "×2.5" };

const emptyZutat = () => ({
  id: Date.now() + Math.random(),
  name: "",
  menge: "",
  custom_kcal: "",
  custom_p: "",
  custom_f: "",
  custom_kh: "",
  separat: false,
  kochfaktor: "2.3",
  isCustom: false,
});

export default function App() {
  const [zutaten, setZutaten] = useState([emptyZutat()]);
  const [topfLeer, setTopfLeer] = useState("");
  const [topfVoll, setTopfVoll] = useState("");
  const [verdampfung, setVerdampfung] = useState("350");
  const [portion, setPortion] = useState("");
  const [result, setResult] = useState(null);
  const [mode, setMode] = useState("topf"); // topf | schaetzung

  const addZutat = () => setZutaten(z => [...z, emptyZutat()]);
  const removeZutat = (id) => setZutaten(z => z.filter(x => x.id !== id));

  const updateZutat = (id, field, value) => {
    setZutaten(z => z.map(x => {
      if (x.id !== id) return x;
      const updated = { ...x, [field]: value };
      if (field === "name") {
        const found = BLS[value];
        updated.isCustom = !found;
      }
      return updated;
    }));
  };

  const getMakros = (z) => {
    const menge = parseFloat(z.menge) || 0;
    let base;
    if (z.isCustom || !BLS[z.name]) {
      base = {
        kcal: parseFloat(z.custom_kcal) || 0,
        p: parseFloat(z.custom_p) || 0,
        f: parseFloat(z.custom_f) || 0,
        kh: parseFloat(z.custom_kh) || 0,
      };
    } else {
      base = BLS[z.name];
    }
    const faktor = menge / 100;
    return {
      kcal: base.kcal * faktor,
      p: base.p * faktor,
      f: base.f * faktor,
      kh: base.kh * faktor,
    };
  };

  const getGekochtesMenge = (z) => {
    const menge = parseFloat(z.menge) || 0;
    if (!z.separat) return menge;
    return menge * parseFloat(z.kochfaktor);
  };

  const berechnen = useCallback(() => {
    // Gesamtkalorien aus Rohzutaten
    let totalKcal = 0, totalP = 0, totalF = 0, totalKH = 0;
    let gesamtVolumen = 0;

    for (const z of zutaten) {
      const m = getMakros(z);
      totalKcal += m.kcal;
      totalP += m.p;
      totalF += m.f;
      totalKH += m.kh;
      gesamtVolumen += getGekochtesMenge(z);
    }

    let gesamtGericht;

    if (mode === "topf") {
      const leer = parseFloat(topfLeer) || 0;
      const voll = parseFloat(topfVoll) || 0;
      gesamtGericht = voll - leer;
      if (gesamtGericht <= 0) {
        alert("Topfgewichte prüfen!");
        return;
      }
    } else {
      gesamtGericht = gesamtVolumen - (parseFloat(verdampfung) || 0);
    }

    const per100 = {
      kcal: (totalKcal / gesamtGericht) * 100,
      p: (totalP / gesamtGericht) * 100,
      f: (totalF / gesamtGericht) * 100,
      kh: (totalKH / gesamtGericht) * 100,
    };

    const portionG = parseFloat(portion) || 0;
    const portionMakro = portionG > 0 ? {
      kcal: (per100.kcal / 100) * portionG,
      p: (per100.p / 100) * portionG,
      f: (per100.f / 100) * portionG,
      kh: (per100.kh / 100) * portionG,
    } : null;

    setResult({ per100, portionMakro, gesamtGericht, totalKcal, totalP, totalF, totalKH });
  }, [zutaten, topfLeer, topfVoll, verdampfung, portion, mode]);

  const fmt = (n) => Math.round(n * 10) / 10;

  return (
    <div style={{
      minHeight: "100vh",
      background: "#0f0f0f",
      color: "#f0ede6",
      fontFamily: "'DM Mono', 'Courier New', monospace",
      padding: "24px 16px",
    }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@300;400;500&family=Syne:wght@700;800&display=swap');
        * { box-sizing: border-box; }
        input, select { outline: none; }
        input::placeholder { color: #444; }
        ::-webkit-scrollbar { width: 4px; }
        ::-webkit-scrollbar-thumb { background: #333; border-radius: 2px; }
        .btn-add:hover { background: #c8f060 !important; color: #0f0f0f !important; }
        .btn-calc:hover { background: #b8e050 !important; }
        .btn-remove:hover { background: #ff4444 !important; color: white !important; }
        .toggle-btn { transition: all 0.2s; }
        .toggle-btn:hover { opacity: 0.8; }
        .zutat-card { transition: border-color 0.2s; }
        .zutat-card:hover { border-color: #333 !important; }
      `}</style>

      {/* Header */}
      <div style={{ maxWidth: 680, margin: "0 auto 32px" }}>
        <div style={{ fontSize: 11, letterSpacing: 4, color: "#555", marginBottom: 8, textTransform: "uppercase" }}>
          Pot-Tare Method
        </div>
        <h1 style={{
          fontFamily: "'Syne', sans-serif",
          fontSize: "clamp(28px, 6vw, 48px)",
          fontWeight: 800,
          margin: 0,
          lineHeight: 1,
          color: "#c8f060",
          letterSpacing: -1,
        }}>
          MAKRO<br />RECHNER
        </h1>
        <div style={{ fontSize: 12, color: "#555", marginTop: 8 }}>
          Für Einpfannen-Gerichte & One-Pot Meals
        </div>
      </div>

      <div style={{ maxWidth: 680, margin: "0 auto" }}>

        {/* Zutaten */}
        <section style={{ marginBottom: 24 }}>
          <div style={{ fontSize: 11, letterSpacing: 3, color: "#555", marginBottom: 12, textTransform: "uppercase" }}>
            01 — Zutaten
          </div>

          {zutaten.map((z, i) => (
            <div key={z.id} className="zutat-card" style={{
              border: "1px solid #222",
              borderRadius: 8,
              padding: 16,
              marginBottom: 10,
              background: "#141414",
            }}>
              <div style={{ display: "flex", gap: 8, marginBottom: 10, alignItems: "center" }}>
                <span style={{ fontSize: 11, color: "#444", minWidth: 20 }}>#{i + 1}</span>

                {/* Name / Auswahl */}
                <div style={{ flex: 2 }}>
                  <input
                    list={`bls-${z.id}`}
                    value={z.name}
                    onChange={e => updateZutat(z.id, "name", e.target.value)}
                    placeholder="Lebensmittel..."
                    style={{
                      width: "100%",
                      background: "#1a1a1a",
                      border: "1px solid #2a2a2a",
                      borderRadius: 6,
                      color: "#f0ede6",
                      padding: "8px 10px",
                      fontSize: 13,
                    }}
                  />
                  <datalist id={`bls-${z.id}`}>
                    {Object.keys(BLS).map(k => <option key={k} value={k} />)}
                  </datalist>
                </div>

                {/* Menge */}
                <div style={{ flex: 1 }}>
                  <input
                    type="number"
                    value={z.menge}
                    onChange={e => updateZutat(z.id, "menge", e.target.value)}
                    placeholder="Gramm (roh)"
                    style={{
                      width: "100%",
                      background: "#1a1a1a",
                      border: "1px solid #2a2a2a",
                      borderRadius: 6,
                      color: "#f0ede6",
                      padding: "8px 10px",
                      fontSize: 13,
                    }}
                  />
                </div>

                <button
                  className="btn-remove"
                  onClick={() => removeZutat(z.id)}
                  style={{
                    background: "transparent",
                    border: "1px solid #2a2a2a",
                    borderRadius: 6,
                    color: "#555",
                    cursor: "pointer",
                    padding: "8px 12px",
                    fontSize: 14,
                  }}
                >×</button>
              </div>

              {/* Custom Makros wenn nicht in BLS */}
              {z.isCustom && z.name && (
                <div style={{ display: "flex", gap: 6, marginBottom: 10, flexWrap: "wrap" }}>
                  <span style={{ fontSize: 11, color: "#c8f060", width: "100%", marginBottom: 4 }}>
                    ⚡ Eigene Makros (pro 100g):
                  </span>
                  {[["custom_kcal", "kcal"], ["custom_p", "Protein"], ["custom_f", "Fett"], ["custom_kh", "KH"]].map(([field, label]) => (
                    <input
                      key={field}
                      type="number"
                      value={z[field]}
                      onChange={e => updateZutat(z.id, field, e.target.value)}
                      placeholder={label}
                      style={{
                        flex: 1,
                        minWidth: 70,
                        background: "#1a1a1a",
                        border: "1px solid #c8f06033",
                        borderRadius: 6,
                        color: "#f0ede6",
                        padding: "6px 8px",
                        fontSize: 12,
                      }}
                    />
                  ))}
                </div>
              )}

              {/* Separat gekocht? */}
              <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                <button
                  className="toggle-btn"
                  onClick={() => updateZutat(z.id, "separat", !z.separat)}
                  style={{
                    background: z.separat ? "#c8f060" : "transparent",
                    border: `1px solid ${z.separat ? "#c8f060" : "#2a2a2a"}`,
                    borderRadius: 4,
                    color: z.separat ? "#0f0f0f" : "#555",
                    cursor: "pointer",
                    padding: "4px 10px",
                    fontSize: 11,
                    letterSpacing: 1,
                  }}
                >
                  {z.separat ? "✓ SEPARAT GEKOCHT" : "SEPARAT KOCHEN?"}
                </button>

                {z.separat && (
                  <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                    <span style={{ fontSize: 11, color: "#555" }}>Kochfaktor:</span>
                    <select
                      value={z.kochfaktor}
                      onChange={e => updateZutat(z.id, "kochfaktor", e.target.value)}
                      style={{
                        background: "#1a1a1a",
                        border: "1px solid #c8f06044",
                        borderRadius: 4,
                        color: "#c8f060",
                        padding: "4px 8px",
                        fontSize: 12,
                      }}
                    >
                      {Object.entries(KOCHFAKTOREN).map(([k, v]) => (
                        <option key={k} value={k}>{v}</option>
                      ))}
                    </select>
                    <span style={{ fontSize: 11, color: "#444" }}>
                      → {fmt((parseFloat(z.menge) || 0) * parseFloat(z.kochfaktor))}g gekocht
                    </span>
                  </div>
                )}
              </div>
            </div>
          ))}

          <button
            className="btn-add"
            onClick={addZutat}
            style={{
              width: "100%",
              background: "transparent",
              border: "1px dashed #333",
              borderRadius: 8,
              color: "#555",
              cursor: "pointer",
              padding: "12px",
              fontSize: 13,
              letterSpacing: 2,
              fontFamily: "inherit",
            }}
          >
            + ZUTAT HINZUFÜGEN
          </button>
        </section>

        {/* Gesamtgewicht */}
        <section style={{ marginBottom: 24 }}>
          <div style={{ fontSize: 11, letterSpacing: 3, color: "#555", marginBottom: 12, textTransform: "uppercase" }}>
            02 — Gesamtgewicht Bestimmen
          </div>

          <div style={{ display: "flex", gap: 8, marginBottom: 12 }}>
            {[["topf", "TOPF WIEGEN"], ["schaetzung", "SCHÄTZEN"]].map(([m, label]) => (
              <button
                key={m}
                className="toggle-btn"
                onClick={() => setMode(m)}
                style={{
                  flex: 1,
                  background: mode === m ? "#c8f060" : "transparent",
                  border: `1px solid ${mode === m ? "#c8f060" : "#2a2a2a"}`,
                  borderRadius: 6,
                  color: mode === m ? "#0f0f0f" : "#555",
                  cursor: "pointer",
                  padding: "10px",
                  fontSize: 11,
                  letterSpacing: 2,
                  fontFamily: "inherit",
                  fontWeight: mode === m ? 600 : 400,
                }}
              >{label}</button>
            ))}
          </div>

          {mode === "topf" ? (
            <div style={{ display: "flex", gap: 8 }}>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 11, color: "#444", marginBottom: 4 }}>Topf leer (g)</div>
                <input
                  type="number"
                  value={topfLeer}
                  onChange={e => setTopfLeer(e.target.value)}
                  placeholder="z.B. 1500"
                  style={{
                    width: "100%",
                    background: "#1a1a1a",
                    border: "1px solid #2a2a2a",
                    borderRadius: 6,
                    color: "#f0ede6",
                    padding: "10px 12px",
                    fontSize: 14,
                    fontFamily: "inherit",
                  }}
                />
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 11, color: "#444", marginBottom: 4 }}>Topf mit Essen (g)</div>
                <input
                  type="number"
                  value={topfVoll}
                  onChange={e => setTopfVoll(e.target.value)}
                  placeholder="z.B. 5300"
                  style={{
                    width: "100%",
                    background: "#1a1a1a",
                    border: "1px solid #2a2a2a",
                    borderRadius: 6,
                    color: "#f0ede6",
                    padding: "10px 12px",
                    fontSize: 14,
                    fontFamily: "inherit",
                  }}
                />
              </div>
              {topfLeer && topfVoll && (
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: 11, color: "#c8f060", marginBottom: 4 }}>Essen gesamt</div>
                  <div style={{
                    background: "#1a1a1a",
                    border: "1px solid #c8f06033",
                    borderRadius: 6,
                    color: "#c8f060",
                    padding: "10px 12px",
                    fontSize: 14,
                  }}>
                    {(parseFloat(topfVoll) - parseFloat(topfLeer)) || 0}g
                  </div>
                </div>
              )}
            </div>
          ) : (
            <div style={{ display: "flex", gap: 8, alignItems: "flex-end" }}>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 11, color: "#444", marginBottom: 4 }}>Verdampfung schätzen (g)</div>
                <input
                  type="number"
                  value={verdampfung}
                  onChange={e => setVerdampfung(e.target.value)}
                  style={{
                    width: "100%",
                    background: "#1a1a1a",
                    border: "1px solid #2a2a2a",
                    borderRadius: 6,
                    color: "#f0ede6",
                    padding: "10px 12px",
                    fontSize: 14,
                    fontFamily: "inherit",
                  }}
                />
              </div>
              <div style={{ fontSize: 11, color: "#444", padding: "10px 0", flex: 2 }}>
                Typisch: 200–400g bei ~30 Min kochen
              </div>
            </div>
          )}
        </section>

        {/* Portion */}
        <section style={{ marginBottom: 24 }}>
          <div style={{ fontSize: 11, letterSpacing: 3, color: "#555", marginBottom: 12, textTransform: "uppercase" }}>
            03 — Meine Portion (optional)
          </div>
          <input
            type="number"
            value={portion}
            onChange={e => setPortion(e.target.value)}
            placeholder="z.B. 600g"
            style={{
              width: "100%",
              background: "#1a1a1a",
              border: "1px solid #2a2a2a",
              borderRadius: 6,
              color: "#f0ede6",
              padding: "10px 12px",
              fontSize: 14,
              fontFamily: "inherit",
            }}
          />
        </section>

        {/* Berechnen */}
        <button
          className="btn-calc"
          onClick={berechnen}
          style={{
            width: "100%",
            background: "#c8f060",
            border: "none",
            borderRadius: 8,
            color: "#0f0f0f",
            cursor: "pointer",
            padding: "16px",
            fontSize: 14,
            letterSpacing: 3,
            fontFamily: "inherit",
            fontWeight: 600,
            marginBottom: 24,
          }}
        >
          BERECHNEN →
        </button>

        {/* Ergebnis */}
        {result && (
          <div style={{
            border: "1px solid #c8f06033",
            borderRadius: 8,
            padding: 20,
            background: "#141414",
            marginBottom: 32,
          }}>
            <div style={{ fontSize: 11, letterSpacing: 3, color: "#c8f060", marginBottom: 16, textTransform: "uppercase" }}>
              ✓ Ergebnis
            </div>

            <div style={{ fontSize: 12, color: "#444", marginBottom: 16 }}>
              Gesamtgericht: <span style={{ color: "#888" }}>{fmt(result.gesamtGericht)}g</span>
              {" · "}Gesamt kcal: <span style={{ color: "#888" }}>{fmt(result.totalKcal)} kcal</span>
            </div>

            {/* Pro 100g */}
            <div style={{ marginBottom: result.portionMakro ? 20 : 0 }}>
              <div style={{ fontSize: 11, color: "#555", marginBottom: 8 }}>PRO 100g</div>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 8 }}>
                {[
                  ["kcal", result.per100.kcal, "#c8f060"],
                  ["Protein", result.per100.p, "#60c8f0"],
                  ["Fett", result.per100.f, "#f0a060"],
                  ["KH", result.per100.kh, "#c060f0"],
                ].map(([label, val, color]) => (
                  <div key={label} style={{
                    background: "#1a1a1a",
                    borderRadius: 6,
                    padding: "12px 8px",
                    textAlign: "center",
                    border: `1px solid ${color}22`,
                  }}>
                    <div style={{ fontSize: 18, fontWeight: 500, color }}>{fmt(val)}</div>
                    <div style={{ fontSize: 10, color: "#444", marginTop: 2, letterSpacing: 1 }}>{label}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Portion */}
            {result.portionMakro && (
              <div style={{ marginTop: 16 }}>
                <div style={{ fontSize: 11, color: "#555", marginBottom: 8 }}>
                  MEINE PORTION ({portion}g)
                </div>
                <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 8 }}>
                  {[
                    ["kcal", result.portionMakro.kcal, "#c8f060"],
                    ["Protein", result.portionMakro.p, "#60c8f0"],
                    ["Fett", result.portionMakro.f, "#f0a060"],
                    ["KH", result.portionMakro.kh, "#c060f0"],
                  ].map(([label, val, color]) => (
                    <div key={label} style={{
                      background: "#1f1f1f",
                      borderRadius: 6,
                      padding: "14px 8px",
                      textAlign: "center",
                      border: `1px solid ${color}44`,
                    }}>
                      <div style={{ fontSize: 22, fontWeight: 500, color }}>{fmt(val)}</div>
                      <div style={{ fontSize: 10, color: "#555", marginTop: 2, letterSpacing: 1 }}>{label}</div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        <div style={{ fontSize: 11, color: "#333", textAlign: "center", paddingBottom: 32 }}>
          Pot-Tare Method · BLS Referenz · Kaan's Makro Tracker
        </div>
      </div>
    </div>
  );
}
