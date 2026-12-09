export type SchemaType =
  | 'Organization'
  | 'Article'
  | 'BlogPosting'
  | 'BreadcrumbList'
  | 'Product'
  | 'LocalBusiness'
  | 'WebSite';

export interface SchemaValidationResult {
  jsonValid: boolean;
  syntaxError?: string;
  missingRequired: string[];
  missingRecommended: string[];
  warnings: string[];
}

export function buildSchemaObject(
  type: SchemaType,
  fields: Record<string, string>
): Record<string, unknown> {
  const clean = (k: string) => (fields[k] || '').trim();

  switch (type) {
    case 'Organization': {
      const obj: Record<string, unknown> = {
        '@context': 'https://schema.org',
        '@type': 'Organization',
        name: clean('name'),
        url: clean('url'),
      };
      if (clean('logo')) obj.logo = clean('logo');
      if (clean('sameAs')) {
        obj.sameAs = clean('sameAs')
          .split(',')
          .map((s) => s.trim())
          .filter(Boolean);
      }
      if (clean('contactEmail')) {
        obj.contactPoint = {
          '@type': 'ContactPoint',
          email: clean('contactEmail'),
          contactType: 'customer support',
        };
      }
      return obj;
    }

    case 'Article':
    case 'BlogPosting': {
      const obj: Record<string, unknown> = {
        '@context': 'https://schema.org',
        '@type': type,
        headline: clean('headline'),
        description: clean('description'),
        datePublished: clean('datePublished'),
      };
      if (clean('dateModified')) obj.dateModified = clean('dateModified');
      if (clean('image')) obj.image = clean('image');
      if (clean('url')) obj.mainEntityOfPage = clean('url');
      if (clean('authorName')) {
        obj.author = {
          '@type': 'Person',
          name: clean('authorName'),
        };
      }
      if (clean('publisherName')) {
        obj.publisher = {
          '@type': 'Organization',
          name: clean('publisherName'),
        };
      }
      return obj;
    }

    case 'BreadcrumbList': {
      const rawItems = clean('items')
        .split('\n')
        .map((line) => line.trim())
        .filter(Boolean);
      const itemListElement = rawItems.map((line, index) => {
        const [name, itemUrl] = line.split('|').map((p) => p.trim());
        return {
          '@type': 'ListItem',
          position: index + 1,
          name: name || `Item ${index + 1}`,
          ...(itemUrl ? { item: itemUrl } : {}),
        };
      });
      return {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement,
      };
    }

    case 'Product': {
      const obj: Record<string, unknown> = {
        '@context': 'https://schema.org',
        '@type': 'Product',
        name: clean('name'),
        description: clean('description'),
      };
      if (clean('image')) obj.image = clean('image');
      if (clean('brand')) {
        obj.brand = {
          '@type': 'Brand',
          name: clean('brand'),
        };
      }
      if (clean('sku')) obj.sku = clean('sku');
      if (clean('price') && clean('currency')) {
        obj.offers = {
          '@type': 'Offer',
          price: clean('price'),
          priceCurrency: clean('currency'),
          availability: clean('availability') || 'https://schema.org/InStock',
          ...(clean('url') ? { url: clean('url') } : {}),
        };
      }
      return obj;
    }

    case 'LocalBusiness': {
      const obj: Record<string, unknown> = {
        '@context': 'https://schema.org',
        '@type': 'LocalBusiness',
        name: clean('name'),
        url: clean('url'),
      };
      if (clean('telephone')) obj.telephone = clean('telephone');
      if (clean('streetAddress') || clean('addressLocality')) {
        obj.address = {
          '@type': 'PostalAddress',
          streetAddress: clean('streetAddress'),
          addressLocality: clean('addressLocality'),
          addressRegion: clean('addressRegion'),
          postalCode: clean('postalCode'),
          addressCountry: clean('addressCountry'),
        };
      }
      if (clean('openingHours')) obj.openingHours = clean('openingHours');
      return obj;
    }

    case 'WebSite': {
      const obj: Record<string, unknown> = {
        '@context': 'https://schema.org',
        '@type': 'WebSite',
        name: clean('name'),
        url: clean('url'),
      };
      if (clean('searchUrlTemplate')) {
        obj.potentialAction = {
          '@type': 'SearchAction',
          target: clean('searchUrlTemplate'),
          'query-input': 'required name=search_term_string',
        };
      }
      return obj;
    }
  }
}

export function validateSchemaJson(jsonString: string, type: SchemaType): SchemaValidationResult {
  const missingRequired: string[] = [];
  const missingRecommended: string[] = [];
  const warnings: string[] = [];

  let parsed: Record<string, unknown>;
  try {
    parsed = JSON.parse(jsonString);
  } catch (err) {
    return {
      jsonValid: false,
      syntaxError: err instanceof Error ? err.message : 'Invalid JSON syntax.',
      missingRequired,
      missingRecommended,
      warnings,
    };
  }

  if (!parsed['@context']) missingRequired.push('@context');
  if (!parsed['@type']) missingRequired.push('@type');

  const checkReq = (keys: string[]) => {
    keys.forEach((k) => {
      if (!parsed[k] || (typeof parsed[k] === 'string' && !(parsed[k] as string).trim())) {
        missingRequired.push(k);
      }
    });
  };

  const checkRec = (keys: string[]) => {
    keys.forEach((k) => {
      if (!parsed[k] || (typeof parsed[k] === 'string' && !(parsed[k] as string).trim())) {
        missingRecommended.push(k);
      }
    });
  };

  switch (type) {
    case 'Organization':
      checkReq(['name', 'url']);
      checkRec(['logo', 'sameAs']);
      break;
    case 'Article':
    case 'BlogPosting':
      checkReq(['headline', 'datePublished']);
      checkRec(['author', 'publisher', 'image', 'description']);
      break;
    case 'BreadcrumbList':
      if (!Array.isArray(parsed.itemListElement) || parsed.itemListElement.length === 0) {
        missingRequired.push('itemListElement');
      }
      break;
    case 'Product':
      checkReq(['name']);
      checkRec(['description', 'image', 'brand', 'offers']);
      break;
    case 'LocalBusiness':
      checkReq(['name', 'url']);
      checkRec(['address', 'telephone']);
      break;
    case 'WebSite':
      checkReq(['name', 'url']);
      checkRec(['potentialAction']);
      break;
  }

  if (missingRequired.length > 0) {
    warnings.push(`Missing required properties: ${missingRequired.join(', ')}.`);
  }
  if (missingRecommended.length > 0) {
    warnings.push(`Recommended properties not set: ${missingRecommended.join(', ')}.`);
  }

  return {
    jsonValid: true,
    missingRequired,
    missingRecommended,
    warnings,
  };
}
