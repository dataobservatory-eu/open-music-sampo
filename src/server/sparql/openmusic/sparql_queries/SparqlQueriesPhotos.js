const perspectiveID = 'photos'


export const photoProperties = `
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
      ?id wdt:P14 ?type__id .
      ?type__id rdfs:label ?type__prefLabel .
      FILTER(LANGMATCHES(LANG(?type__prefLabel),'en'))
    }
    UNION
    {
      ?id schema:description ?description__id .
      BIND(?description__id AS ?description__prefLabel)
      FILTER(LANGMATCHES(LANG(?description__id),'en'))
    }
    UNION
    {
      ?id p:P5/ps:P5 ?type__id .
      ?type__id rdfs:label ?type__prefLabel .
      FILTER(LANGMATCHES(LANG(?type__prefLabel),'en'))
    }
    UNION
    {
      {
        SELECT ?id (MIN(?img1) AS ?firstImg1) WHERE {
          ?id p:P131/ps:P131 ?img1 .
        }
        GROUP BY ?id
      }
      BIND(IRI(CONCAT(STR(?id), "/image")) AS ?image__id)
      BIND(?firstImg1 AS ?image__url)
    }
    UNION
    {
      FILTER NOT EXISTS { ?id p:P131/ps:P131 ?img1 }
      {
        SELECT ?id (MIN(?img2) AS ?firstImg2) WHERE {
          ?id p:P13/ps:P13 ?img2 .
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
      ?occurrenceStatement pq:P100 ?spatialRelation__id .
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
