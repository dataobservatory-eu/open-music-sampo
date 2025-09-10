const perspectiveID = 'soundrecordings'


export const soundrecordingProperties = `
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
      ?id p:P37/ps:P37 ?language__id .
      ?language__id rdfs:label ?language__prefLabel .
      FILTER(LANGMATCHES(LANG(?language__prefLabel),'en'))
    }
    UNION
    {
      ?id p:P117 ?agentStmt .
        ?agentStmt ps:P117 ?performer__id ;
                   pq:P118 <https://reprexbase.eu/skcmdb/Item:Q489> .
        ?performer__id rdfs:label ?performer__prefLabel .
        FILTER(LANGMATCHES(LANG(?performer__prefLabel),'en'))
    }
    UNION
    {
      ?id p:P117 ?composerStmt .
      ?composerStmt ps:P117 ?composer__id ;
                    pq:P118 <https://reprexbase.eu/skcmdb/Item:Q481> .
      ?composer__id rdfs:label ?composer__prefLabel .
      FILTER(LANGMATCHES(LANG(?composer__prefLabel),'en'))
    }
    UNION
    {
      ?id p:P56/ps:P56 ?rawID .
      BIND(STR(?rawID) AS ?trackid__prefLabel)
      BIND(?rawID AS ?trackid__id)
      BIND(IRI(CONCAT("https://open.spotify.com/track/", STR(?rawID))) AS ?trackid__dataProviderUrl)
    }
    UNION
    {
      ?id p:P99 ?timespanStmt .
      ?timespanStmt ps:P99 ?pubdate_s ;
                    pq:P100 <https://reprexbase.eu/skcmdb/Item:Q96> .
      OPTIONAL { ?timespanStmt ps:P99 ?pubdate_e . }
      BIND(xsd:date(?pubdate_s) AS ?pubdate__start)
      BIND(xsd:date(?pubdate_e) AS ?pubdate__end)
      BIND(IF(?pubdate__start = ?pubdate__end,
              STR(?pubdate__start),
              CONCAT(STR(?pubdate__start), "–", STR(?pubdate__end))
            ) AS ?pubdate__prefLabel)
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
