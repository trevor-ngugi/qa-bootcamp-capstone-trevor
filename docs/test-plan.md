# Test plan structure

## Scope


to test the following features

### product search
- Search products using their names.
- Search using partial product names.
- Search using different letter cases.
- Search using product names containing spaces.
- Handle searches that return no matching products.
- Clear previously entered search terms.

### category and price filtering
- Filter products by category.
- Filter products using minimum and maximum prices.
- Apply category and price filters simultaneously.
- Verify that returned products satisfy the selected filters.
- Clear filters independently.
- Handle empty results and invalid price ranges.

### product sorting
- Sort products alphabetically (A–Z and Z–A).
- Sort products by price (low-to-high and high-to-low).
- Verify sorting consistency across pagination.
- Preserve search and filter criteria when sorting.

### feature interactions
- Search and filter products together.
- Search, filter and sort products together.
- Navigate between pages after applying filters and sorting.
- Verify that outdated results are not displayed after changing search criteria.


## Exclusions
the follwoing are to be excluded from the  test
- Products with identical prices or similar names are not consistently ordered.
- Searching for multiple different products in one query, such as "hammer and pliers".
- Searching with spaces between individual characters, such as "h a m m e r".
- Advanced performance and load testing with many concurrent shoppers.
- Testing the checkout and payment process.
- Testing product creation, deletion and catalogue administration.

## Assumptions

The following assumptions will be used until the product owner clarifies the expected behaviour.

| No. | Unclear point | Assumption |
| --- | --- | --- |
| A1 | Case sensitivity | Search should be case-insensitive. |
| A2 | Partial search | Search should support partial product names. |
| A3 | Minimum search length | Search should work with at least one character unless a minimum is specified. |
| A4 | Spaces | Spaces between words should be supported. Leading and trailing spaces should be ignored. |
| A5 | Empty search | The application should display clear feedback when no products match. |
| A6 | Multiple categories | Multiple categories should be selectable if supported by the intended design. |
| A7 | Price boundaries | Minimum and maximum price boundaries should be inclusive. |
| A8 | Invalid price range | The application should prevent or clearly handle a minimum price greater than the maximum price. |
| A9 | Combined filters | Products must satisfy both the selected category and price range. |
| A10 | Clearing filters | Clearing one filter should preserve other active filters. |
| A11 | Name sorting | A–Z and Z–A should produce correct alphabetical ordering. |
| A12 | Price sorting | Low-to-high and high-to-low should produce correct numerical ordering. |
| A13 | Pagination | Sorting should be consistent across all result pages. |
| A14 | Feature interactions | Changing sorting should preserve active search and filter criteria. |
| A15 | Performance | Search, filtering and sorting should respond within a target agreed with the product owner. |
| A16 | Mobile | Product discovery features should be accessible on mobile devices. |
| A17 | Release representation | The live Toolshop site is assumed to represent the Friday release. The final recommendation is conditional on this assumption being valid. |


## Risks

| Risk | Likelihood | Impact | Why | A test idea |
| --- | --- | --- | --- | --- |
| Search returns products that do not match the shopper's search term. | Medium | High | Shoppers may select or purchase irrelevant products, resulting in lost sales and reduced trust. | Search for a specific product name and verify that every returned product matches the search criteria. |
| Price filtering displays products outside the selected price range. | Medium | High | Shoppers may see products they cannot afford or miss products within their budget. This can lead to incorrect purchasing decisions. | Apply a minimum and maximum price and verify that every returned product falls within the selected range. |
| Category and price filters do not work correctly when applied together. | Medium | High | Shoppers may receive irrelevant products instead of products matching both selected conditions. | Select a category and a price range simultaneously and verify that every result satisfies both conditions. |
| Sorting displays products in the wrong order. | Medium | High | Shoppers may make purchasing decisions based on incorrect price or alphabetical ordering. The business may lose customer trust. | Sort products from low-to-high and high-to-low, then verify the actual numerical price order. Repeat for A–Z and Z–A. |
| Search fails to return relevant products when shoppers use different letter cases or partial product names. | Medium | Medium | Shoppers may fail to find products that are available in the catalogue, potentially causing lost sales. | Search using uppercase, lowercase and partial product names and compare the returned results. |
| Applying or clearing one filter unintentionally removes another active filter. | Medium | Medium | Shoppers may lose their selected search criteria and receive unexpected products. | Apply category and price filters, clear one filter and verify that the other remains active. |
| Search or filtering produces no clear feedback when there are no matching products. | Medium | Medium | Shoppers may assume the website is broken instead of understanding that no matching products exist. | Search for a non-existent product and apply a filter combination that returns no results. Verify the feedback displayed. |
| Search, filtering or sorting takes too long to return results. | Medium | Medium | Slow product discovery may frustrate shoppers and cause them to abandon the website. | Measure the time taken to complete search, filtering and sorting operations and compare against the agreed response-time target. |
| Search, filtering or sorting is unavailable or difficult to use on mobile devices. | Medium | High | Mobile shoppers may be unable to discover products effectively, resulting in lost sales and poor user experience. | Open the website using a mobile viewport and verify that search, filters and sorting are accessible and usable. |
| Products with identical prices or similar names are not handled consistently during sorting. | Low | Medium | Shoppers may see confusing or inconsistent product ordering, reducing confidence in the sorting feature. | Identify products with identical prices or similar names and verify their ordering after sorting. |

## Scenarios

| ID | Scenario | Steps | Expected result | Expected result source | Type | Automate? |
| --- | --- | --- | --- | --- | --- | --- |
| TC01 | Search for an existing product | Enter a valid product name and submit. | Relevant matching products are returned. | Brief | UI + API | Yes |
| TC02 | Search using a partial product name | Enter part of an existing product name. | Matching products are returned. | Assumption A2 | UI + API | Yes |
| TC03 | Search using different letter cases | Search using uppercase and lowercase versions of the same product name. | Equivalent matching results are returned. | Product owners answer | UI + API | Yes |
| TC04 | Search for a non-existent product | Enter a unique product name that does not exist. | No irrelevant products are returned and clear feedback is displayed. | Assumption A5 | UI + API | Yes |
| TC05 | Clear a search term | Enter a product name, submit, then click the clear button. | Search term is cleared and the appropriate unfiltered results are restored. | Assumption A4 / A5 | UI | Yes |
| TC06 | Filter products by category | Select an available category. | All returned products belong to the selected category. | Brief | UI + API | Yes |
| TC07 | Filter products by minimum and maximum price | Set a minimum and maximum price. | All returned products fall within the selected range. | Brief + Assumption A7 | UI + API | Yes |
| TC08 | Test price boundaries | Apply a price range and check products priced exactly at its minimum and maximum. | Products on both boundaries are included. | Product owner answer | UI + API | Yes |
| TC09 | Apply category and price filters together | Select a category and set a price range. | Every returned product belongs to the category and falls within the price range. | Brief + Assumption A9 | UI + API | Yes |
| TC10 | Clear one filter while another is active | Apply category and price filters, then clear only the category filter. | The price filter remains active. | Assumption A10 | UI | Yes |
| TC11 | Apply an invalid price range | Enter a minimum price greater than the maximum price. | Invalid range is prevented or clearly handled. | Assumption A8 | UI + API | Yes |
| TC12 | Search and filter together | Search for a product and apply a category filter. | Returned products satisfy both the search and category criteria. | Brief + Assumption A9 | UI + API | Yes |
| TC13 | Sort products A–Z | Select name ascending. | Products are arranged alphabetically from A–Z. | Brief + Assumption A11 | UI + API | Yes |
| TC14 | Sort products Z–A | Select name descending. | Products are arranged alphabetically from Z–A. | Brief + Assumption A11 | UI + API | Yes |
| TC15 | Sort products low-to-high | Select price ascending. | Product prices are arranged from lowest to highest. | Brief + Assumption A12 | UI + API | Yes |
| TC16 | Sort products high-to-low | Select price descending. | Product prices are arranged from highest to lowest. | Brief + Assumption A12 | UI + API | Yes |
| TC17 | Search, filter and sort together | Search for a product, apply category and price filters, then sort results. | All returned products satisfy the search and filter criteria and follow the selected sorting order. | Brief + Assumptions A2, A9, A14 | UI | Yes |
| TC18 | Check mobile product discovery | Open the website using a mobile viewport and access search, filters and sorting. | Product discovery controls are accessible and usable. | Product owner answer | UI | Yes |
| TC19 | Observe search response time | Perform a search and measure the response time. | Response time meets the agreed performance target. | Product owner's answers | UI + API | Yes |
| TC20 | Observe filter response time | Apply category and price filters and measure response time. | Filtering meets the agreed performance target. | Product owner's answers | UI + API | Yes |
| TC21 | Verify API product data | Retrieve products through the documented API and validate returned product information. | API returns valid product data consistent with documented behaviour. | API documentation | API | Yes |

### thursday automation selection

#### selected cases and reasons

| Test case | Why I chose it |
| --- | --- |
| TC01 – UI product search (positive) | Product search is a core requirement. This test protects the main shopper journey and is repeatable using an existing product. |
| TC02 – UI product search (negative) | It checks how the application handles a search with no matching products, helping prevent confusing or misleading results. |
| TC03 – UI category filter | Category filtering is a core requirement and can be verified by checking the category of the displayed products. |
| TC04 – UI price range filter | Price filtering directly affects product discovery. It is repeatable and can be checked against the selected minimum and maximum prices. |
| TC05 – API product search (positive) | It verifies that the search endpoint returns relevant products and protects the underlying search functionality. |
| TC06 – API product search (negative) | It checks how the API handles a valid search request with no matching products, rather than only testing successful searches. |
| TC07 – API category filter | It verifies that the API returns products belonging to the requested category and helps identify incorrect filtering at the data level. |
| TC08 – API price sorting | It checks that the API returns products in the requested ascending price order, protecting the sorting functionality. |

#### Manual test evidence
| Test case | Pass/fail | Observation | Evidence |
| --- | --- | --- | --- |
| TC02 – UI product search (negative) | Pass | When an item that is not sold in the shop is searched for, the item is not displayed. | [View evidence](../images/negativeSearch2.png) |
| TC04 – UI price range filter | Pass | Items shown in the shop fall within the selected price range. | [View evidence](../images/priceRange2.png) |

#### Automated tests done

- TC01-both UI and api test
- TC13-api price sorting  test


## Test Data and enviroment
### Test Data
Test data will be retrieved dynamically from the Toolshop catalogue.

| Data needed | Purpose |
| --- | --- |
| Existing product names | Test valid product searches. |
| Partial product names | Test partial matching. |
| Product names with different letter cases | Test case-insensitive search. |
| Product names containing spaces | Test whitespace handling. |
| Non-existent product name | Test negative search behaviour. |
| Available category names | Test category filtering. |
| Products from different categories | Verify category accuracy. |
| Products with different prices | Test price filtering and sorting. |
| Products at price boundaries | Test inclusive minimum and maximum prices. |
| Products with multiple pages of results | Test pagination and sorting consistency. |
| Search and filter combinations | Test interactions between features. |

Test data rulles:
1. Do not hardcode product IDs.
2. Do not hardcode catalogue product counts.
3. Retrieve available products and categories dynamically.
4. Use products that satisfy the required test conditions.
5. Record the selected test data so results can be reproduced.
6. Handle cases where suitable test data is unavailable.

### Test environment

| Component | Environment / Tool |
| --- | --- |
| Website under test | https://practicesoftwaretesting.com/ |
| API base URL | https://api.practicesoftwaretesting.com |
| Programming language | TypeScript |
| UI automation | Playwright |
| API automation | Playwright API testing |
| Browser | Chromium |
| Version control | Git and GitHub |
| Evidence | Screenshots, traces, API responses and test reports |


## Release criteria

The release recommendation will be based on test evidence, defect severity, requirement coverage and outstanding risks.

### Ship

Recommend SHIP when:
- All critical product discovery requirements have passed.
- Search returns accurate and relevant results.
- Category and price filtering return correct results individually and together.
- Name and price sorting work correctly.
- Pagination maintains consistent sorting behaviour.
- No unresolved high-severity defects affect core product discovery.
- UI and API tests pass for the agreed critical scenarios.
- Remaining medium- and low-risk issues are understood and acceptable.
- The live site is confirmed to represent the Friday release.

### Hold

Recommend HOLD when:
- Search returns incorrect or irrelevant products.
- Price filtering displays products outside the selected range.
- Category and price filters fail when combined.
- Sorting produces incorrect product ordering.
- Pagination causes incorrect or inconsistent product results.
- Critical search, filtering or sorting functionality is unavailable.
- A high-severity defect remains unresolved and could materially affect shoppers.
- Critical requirements cannot be verified due to insufficient evidence.
- The relationship between the live site and Friday release cannot be established and the recommendation cannot otherwise be supported.

### Ship with known risks

Recommend SHIP WITH KNOWN RISKS when:
- All critical product discovery requirements pass.
- No unresolved high-severity defects affect core functionality.
- Some medium- or low-severity defects remain.
- The outstanding risks have been documented with evidence.
- The product owner understands and accepts the outstanding risks.
- There is an agreed plan to address the known issues.
- The live site represents the Friday release, or the recommendation explicitly states the remaining uncertainty

