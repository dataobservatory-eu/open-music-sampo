const perspectiveID = 'publications'


export const publicationProperties = `
    {
      ?id rdfs:label ?prefLabel__id .
      BIND(?prefLabel__id AS ?prefLabel__prefLabel)
      BIND(?id AS ?prefLabel__dataProviderUrl)
      BIND(?id as ?uri__id)
      BIND(?id as ?uri__dataProviderUrl)
      BIND(?id as ?uri__prefLabel)
    }
    UNION
    {
      ?id p:P7/ps:P7 ?partof__id .
      ?partof__id rdfs:label ?partof__prefLabel .
      FILTER(LANGMATCHES(LANG(?partof__prefLabel),'en'))
    }
    UNION
    {
      ?id p:P5/ps:P5 ?type__id .
      ?type__id rdfs:label ?type__prefLabel .
      FILTER(LANGMATCHES(LANG(?type__prefLabel),'en'))
    }
    UNION
    {
      ?id p:P106/ps:P106 ?creator__id .
      ?creator__id rdfs:label ?creator__prefLabel .
      FILTER(LANGMATCHES(LANG(?creator__prefLabel),'en'))
    }
    UNION
    {
      ?id p:P125/ps:P125 ?publisher__id .
      ?publisher__id rdfs:label ?publisher__prefLabel .
      FILTER(LANGMATCHES(LANG(?publisher__prefLabel),'en'))
    }
    UNION
    {
      ?id p:P123/ps:P123 ?pubdate_s, ?pubdate_e .
      BIND(xsd:date(?pubdate_s) as ?pubdate__start)
      BIND(xsd:date(?pubdate_e) as ?pubdate__end)
      BIND(
        IF(?pubdate__start = ?pubdate__end,
          STR(?pubdate__start),
          CONCAT(STR(?pubdate__start), "–", STR(?pubdate__end))
        ) AS ?pubdate__prefLabel)
    }
    UNION
    {
      ?id p:P54/ps:P54 ?doi__id, ?doi__prefLabel, ?doi__dataProviderUrl .
    }
    UNION
    {
      ?id p:P37/ps:P37 ?language__id .
      ?language__id rdfs:label ?language__prefLabel .
      FILTER(LANGMATCHES(LANG(?language__prefLabel),'en'))
    }    
    UNION
    {
      ?id wdt:P73 ?location__id .
      ?location__id rdfs:label ?location__prefLabel .
      FILTER(LANGMATCHES(LANG(?location__prefLabel), 'en'))
    }
    UNION
    {
      ?id p:P73 ?occurrenceStatement .
      ?occurrenceStatement ps:P73 ?location__id .
      ?occurrenceStatement pq:P98 ?spatialRelation__id .
      ?location__id rdfs:label ?location__prefLabel .
      ?spatialRelation__id rdfs:label ?spatialRelation__prefLabel .
      FILTER(LANGMATCHES(LANG(?location__prefLabel),'en'))
      FILTER(LANGMATCHES(LANG(?spatialRelation__prefLabel),'en'))
    }
    UNION 
    {
      ?id p:P111 ?stmt .
      ?stmt ps:P111 ?accessPoint__id .
      BIND(STR(?accessPoint__id) AS ?accessPoint__prefLabel)
      BIND(?accessPoint__id AS ?accessPoint__dataProviderUrl) 
      OPTIONAL {
        ?stmt pq:P112 ?accessType__id .
        ?accessType__id rdfs:label ?accessType__prefLabel .
       FILTER(LANG(?accessType__prefLabel) = "en")
     }}
`

export const knowledgeGraphMetadataQuery = `
  SELECT *
  WHERE {
    ?id a sd:Dataset ;
        dct:title ?title ;
        dct:publisher ?publisher ;
        dct:rightsHolder ?rightsHolder ;
        dct:modified ?modified ;
        dct:source ?databaseDump__id .
    ?databaseDump__id skos:prefLabel ?databaseDump__prefLabel ;
                      mmm-schema:data_provider_url ?databaseDump__dataProviderUrl ;
                      dct:modified ?databaseDump__modified .
  }
`
