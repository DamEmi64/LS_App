# DailyApi

All URIs are relative to *http://localhost*

|Method | HTTP request | Description|
|------------- | ------------- | -------------|
|[**create**](#create) | **POST** /api/Daily | |
|[**deleteById**](#deletebyid) | **DELETE** /api/Daily/{id} | |
|[**get**](#get) | **GET** /api/Daily | |
|[**getById**](#getbyid) | **GET** /api/Daily/{id} | |
|[**updateById**](#updatebyid) | **PUT** /api/Daily/{id} | |
|[**updateByIdMarkAsDone**](#updatebyidmarkasdone) | **PUT** /api/Daily/{id}/MarkAsDone | |
|[**updateByIdRepeatTurnOff**](#updatebyidrepeatturnoff) | **PUT** /api/Daily/{id}/Repeat/TurnOff | |
|[**updateByIdRepeatTurnOn**](#updatebyidrepeatturnon) | **PUT** /api/Daily/{id}/Repeat/TurnOn | |

# **create**
> create()


### Example

```typescript
import {
    DailyApi,
    Configuration,
    DailyTaskDto
} from './api';

const configuration = new Configuration();
const apiInstance = new DailyApi(configuration);

let dailyTaskDto: DailyTaskDto; // (optional)

const { status, data } = await apiInstance.create(
    dailyTaskDto
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **dailyTaskDto** | **DailyTaskDto**|  | |


### Return type

void (empty response body)

### Authorization

[Bearer](../README.md#Bearer)

### HTTP request headers

 - **Content-Type**: application/json-patch+json, application/json, text/json, application/*+json
 - **Accept**: application/json, application/problem+json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | OK |  -  |
|**400** | Bad Request |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **deleteById**
> deleteById()


### Example

```typescript
import {
    DailyApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new DailyApi(configuration);

let id: string; // (default to undefined)

const { status, data } = await apiInstance.deleteById(
    id
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **id** | [**string**] |  | defaults to undefined|


### Return type

void (empty response body)

### Authorization

[Bearer](../README.md#Bearer)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json, application/problem+json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | OK |  -  |
|**400** | Bad Request |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **get**
> DailyTaskDtoResponseList get()


### Example

```typescript
import {
    DailyApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new DailyApi(configuration);

let page: number; // (optional) (default to undefined)
let pageSize: number; // (optional) (default to undefined)
let title: string; // (optional) (default to undefined)

const { status, data } = await apiInstance.get(
    page,
    pageSize,
    title
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **page** | [**number**] |  | (optional) defaults to undefined|
| **pageSize** | [**number**] |  | (optional) defaults to undefined|
| **title** | [**string**] |  | (optional) defaults to undefined|


### Return type

**DailyTaskDtoResponseList**

### Authorization

[Bearer](../README.md#Bearer)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: text/plain, application/json, text/json, application/problem+json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | OK |  -  |
|**400** | Bad Request |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **getById**
> DailyTaskDto getById()


### Example

```typescript
import {
    DailyApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new DailyApi(configuration);

let id: string; // (default to undefined)

const { status, data } = await apiInstance.getById(
    id
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **id** | [**string**] |  | defaults to undefined|


### Return type

**DailyTaskDto**

### Authorization

[Bearer](../README.md#Bearer)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: text/plain, application/json, text/json, application/problem+json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | OK |  -  |
|**400** | Bad Request |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **updateById**
> updateById()


### Example

```typescript
import {
    DailyApi,
    Configuration,
    DailyTaskDto
} from './api';

const configuration = new Configuration();
const apiInstance = new DailyApi(configuration);

let id: string; // (default to undefined)
let dailyTaskDto: DailyTaskDto; // (optional)

const { status, data } = await apiInstance.updateById(
    id,
    dailyTaskDto
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **dailyTaskDto** | **DailyTaskDto**|  | |
| **id** | [**string**] |  | defaults to undefined|


### Return type

void (empty response body)

### Authorization

[Bearer](../README.md#Bearer)

### HTTP request headers

 - **Content-Type**: application/json-patch+json, application/json, text/json, application/*+json
 - **Accept**: application/json, application/problem+json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | OK |  -  |
|**400** | Bad Request |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **updateByIdMarkAsDone**
> updateByIdMarkAsDone()


### Example

```typescript
import {
    DailyApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new DailyApi(configuration);

let id: string; // (default to undefined)

const { status, data } = await apiInstance.updateByIdMarkAsDone(
    id
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **id** | [**string**] |  | defaults to undefined|


### Return type

void (empty response body)

### Authorization

[Bearer](../README.md#Bearer)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json, application/problem+json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | OK |  -  |
|**400** | Bad Request |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **updateByIdRepeatTurnOff**
> updateByIdRepeatTurnOff()


### Example

```typescript
import {
    DailyApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new DailyApi(configuration);

let id: string; // (default to undefined)

const { status, data } = await apiInstance.updateByIdRepeatTurnOff(
    id
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **id** | [**string**] |  | defaults to undefined|


### Return type

void (empty response body)

### Authorization

[Bearer](../README.md#Bearer)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json, application/problem+json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | OK |  -  |
|**400** | Bad Request |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **updateByIdRepeatTurnOn**
> updateByIdRepeatTurnOn()


### Example

```typescript
import {
    DailyApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new DailyApi(configuration);

let id: string; // (default to undefined)

const { status, data } = await apiInstance.updateByIdRepeatTurnOn(
    id
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **id** | [**string**] |  | defaults to undefined|


### Return type

void (empty response body)

### Authorization

[Bearer](../README.md#Bearer)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json, application/problem+json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | OK |  -  |
|**400** | Bad Request |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

