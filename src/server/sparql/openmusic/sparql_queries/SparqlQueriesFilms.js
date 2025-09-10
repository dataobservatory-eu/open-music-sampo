const perspectiveID = 'films'


export const filmProperties = `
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
      ?id wdt:P16 ?partof__id .
      ?partof__id rdfs:label ?partof__prefLabel .
      FILTER(LANGMATCHES(LANG(?partof__prefLabel),'en'))
    }
    UNION
    {
      ?id p:P37/ps:P37 ?language__id .
      ?language__id rdfs:label ?language__prefLabel .
      FILTER(LANGMATCHES(LANG(?language__prefLabel),'en'))
    }
    UNION
    {
      ?id wdt:P384 ?director__id .
      ?director__id rdfs:label ?director__prefLabel .
      FILTER(LANGMATCHES(LANG(?director__prefLabel),'en'))
    }
    UNION
    {
      ?id p:P5/ps:P5 ?type__id .
      ?type__id rdfs:label ?type__prefLabel .
      FILTER(LANGMATCHES(LANG(?type__prefLabel),'en'))
    }
    UNION
    {
      ?id wdt:P85 ?pubdate__id .
      ?pubdate__id rdfs:label ?pubdate__prefLabel .
      FILTER(LANGMATCHES(LANG(?pubdate__prefLabel),'en'))
    }
    UNION
    {
      ?id wdt:P85 ?pubdate_s ;
          wdt:P85 ?pubdate_e .
      BIND(xsd:date(?pubdate_s) as ?pubdate__start)
      BIND(xsd:date(?pubdate_e) as ?pubdate__end)
      BIND(IF(?pubdate__start = ?pubdate__end, STR(?pubdate__start), CONCAT(STR(?pubdate__start), '–', STR(?pubdate__end))) as ?pubdate__prefLabel)
    }
    UNION
    {
      ?id wdt:P99 ?duration__id .
      ?duration__id rdfs:label ?duration__prefLabel .
    }
    UNION
    {
      ?id wdt:P99 ?duration_s ;
          wdt:P99 ?duration_e .
      BIND(xsd:integer(?duration_s) as ?duration__start)
      BIND(xsd:integer(?duration_e) as ?duration__end)
      BIND(IF(?duration__start = ?duration__end, STR(?duration__start), CONCAT(STR(?duration__start), '–', STR(?duration__end))) as ?duration__prefLabel)
    }
    UNION
    {
      {
        SELECT ?id (MIN(?img1) AS ?firstImg1) WHERE {
          ?id wdt:P430 ?img1 .
        }
        GROUP BY ?id
      }
      BIND(IRI(CONCAT(STR(?id), "/image")) AS ?image__id)
      BIND(?firstImg1 AS ?image__url)
    }
    UNION
    {
      FILTER NOT EXISTS { ?id wdt:P430 ?img1 }
      {
        SELECT ?id (MIN(?img2) AS ?firstImg2) WHERE {
          ?id wdt:P29 ?img2 .
        }
        GROUP BY ?id
      }
      BIND(IRI(CONCAT(STR(?id), "/image")) AS ?image__id)
      BIND(?firstImg2 AS ?image__url)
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
