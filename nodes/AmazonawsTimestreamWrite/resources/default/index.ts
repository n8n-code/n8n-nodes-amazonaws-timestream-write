import type { INodeProperties } from 'n8n-workflow';

export const defaultDescription: INodeProperties[] = [
		{
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					]
				}
			},
			"options": [
				{
					"name": "Create Batch Load Task",
					"value": "Create Batch Load Task",
					"action": "Create Batch Load Task",
					"description": "Creates a new Timestream batch load task. A batch load task processes data from a CSV source in an S3 location and writes to a Timestream table. A mapping from source to target is defined in a batch load task. Errors and events are written to a report at an S3 location. For the report, if the KMS key is not specified, the batch load task will be encrypted with a Timestream managed KMS key located in your account. For more information, see <a href=\"https://docs.aws.amazon.com/kms/latest/developerguide/concepts.html#aws-managed-cmk\">Amazon Web Services managed keys</a>. <a href=\"https://docs.aws.amazon.com/timestream/latest/developerguide/ts-limits.html\">Service quotas apply</a>. For details, see <a href=\"https://docs.aws.amazon.com/timestream/latest/developerguide/code-samples.create-batch-load.html\">code sample</a>.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=Timestream_20181101.CreateBatchLoadTask"
						}
					}
				},
				{
					"name": "Create Database",
					"value": "Create Database",
					"action": "Create Database",
					"description": "Creates a new Timestream database. If the KMS key is not specified, the database will be encrypted with a Timestream managed KMS key located in your account. For more information, see <a href=\"https://docs.aws.amazon.com/kms/latest/developerguide/concepts.html#aws-managed-cmk\">Amazon Web Services managed keys</a>. <a href=\"https://docs.aws.amazon.com/timestream/latest/developerguide/ts-limits.html\">Service quotas apply</a>. For details, see <a href=\"https://docs.aws.amazon.com/timestream/latest/developerguide/code-samples.create-db.html\">code sample</a>. ",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=Timestream_20181101.CreateDatabase"
						}
					}
				},
				{
					"name": "Create Table",
					"value": "Create Table",
					"action": "Create Table",
					"description": "Adds a new table to an existing database in your account. In an Amazon Web Services account, table names must be at least unique within each Region if they are in the same database. You might have identical table names in the same Region if the tables are in separate databases. While creating the table, you must specify the table name, database name, and the retention properties. <a href=\"https://docs.aws.amazon.com/timestream/latest/developerguide/ts-limits.html\">Service quotas apply</a>. See <a href=\"https://docs.aws.amazon.com/timestream/latest/developerguide/code-samples.create-table.html\">code sample</a> for details. ",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=Timestream_20181101.CreateTable"
						}
					}
				},
				{
					"name": "Delete Database",
					"value": "Delete Database",
					"action": "Delete Database",
					"description": "<p>Deletes a given Timestream database. <i>This is an irreversible operation. After a database is deleted, the time-series data from its tables cannot be recovered.</i> </p> <note> <p>All tables in the database must be deleted first, or a ValidationException error will be thrown. </p> <p>Due to the nature of distributed retries, the operation can return either success or a ResourceNotFoundException. Clients should consider them equivalent.</p> </note> <p>See <a href=\"https://docs.aws.amazon.com/timestream/latest/developerguide/code-samples.delete-db.html\">code sample</a> for details.</p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=Timestream_20181101.DeleteDatabase"
						}
					}
				},
				{
					"name": "Delete Table",
					"value": "Delete Table",
					"action": "Delete Table",
					"description": "<p>Deletes a given Timestream table. This is an irreversible operation. After a Timestream database table is deleted, the time-series data stored in the table cannot be recovered. </p> <note> <p>Due to the nature of distributed retries, the operation can return either success or a ResourceNotFoundException. Clients should consider them equivalent.</p> </note> <p>See <a href=\"https://docs.aws.amazon.com/timestream/latest/developerguide/code-samples.delete-table.html\">code sample</a> for details.</p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=Timestream_20181101.DeleteTable"
						}
					}
				},
				{
					"name": "Describe Batch Load Task",
					"value": "Describe Batch Load Task",
					"action": "Describe Batch Load Task",
					"description": "Returns information about the batch load task, including configurations, mappings, progress, and other details. <a href=\"https://docs.aws.amazon.com/timestream/latest/developerguide/ts-limits.html\">Service quotas apply</a>. See <a href=\"https://docs.aws.amazon.com/timestream/latest/developerguide/code-samples.describe-batch-load.html\">code sample</a> for details.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=Timestream_20181101.DescribeBatchLoadTask"
						}
					}
				},
				{
					"name": "Describe Database",
					"value": "Describe Database",
					"action": "Describe Database",
					"description": "Returns information about the database, including the database name, time that the database was created, and the total number of tables found within the database. <a href=\"https://docs.aws.amazon.com/timestream/latest/developerguide/ts-limits.html\">Service quotas apply</a>. See <a href=\"https://docs.aws.amazon.com/timestream/latest/developerguide/code-samples.describe-db.html\">code sample</a> for details.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=Timestream_20181101.DescribeDatabase"
						}
					}
				},
				{
					"name": "Describe Endpoints",
					"value": "Describe Endpoints",
					"action": "Describe Endpoints",
					"description": "<p>Returns a list of available endpoints to make Timestream API calls against. This API operation is available through both the Write and Query APIs.</p> <p>Because the Timestream SDKs are designed to transparently work with the service’s architecture, including the management and mapping of the service endpoints, <i>we don't recommend that you use this API operation unless</i>:</p> <ul> <li> <p>You are using <a href=\"https://docs.aws.amazon.com/timestream/latest/developerguide/VPCEndpoints\">VPC endpoints (Amazon Web Services PrivateLink) with Timestream</a> </p> </li> <li> <p>Your application uses a programming language that does not yet have SDK support</p> </li> <li> <p>You require better control over the client-side implementation</p> </li> </ul> <p>For detailed information on how and when to use and implement DescribeEndpoints, see <a href=\"https://docs.aws.amazon.com/timestream/latest/developerguide/Using.API.html#Using-API.endpoint-discovery\">The Endpoint Discovery Pattern</a>.</p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=Timestream_20181101.DescribeEndpoints"
						}
					}
				},
				{
					"name": "Describe Table",
					"value": "Describe Table",
					"action": "Describe Table",
					"description": "Returns information about the table, including the table name, database name, retention duration of the memory store and the magnetic store. <a href=\"https://docs.aws.amazon.com/timestream/latest/developerguide/ts-limits.html\">Service quotas apply</a>. See <a href=\"https://docs.aws.amazon.com/timestream/latest/developerguide/code-samples.describe-table.html\">code sample</a> for details. ",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=Timestream_20181101.DescribeTable"
						}
					}
				},
				{
					"name": "List Batch Load Tasks",
					"value": "List Batch Load Tasks",
					"action": "List Batch Load Tasks",
					"description": "Provides a list of batch load tasks, along with the name, status, when the task is resumable until, and other details. See <a href=\"https://docs.aws.amazon.com/timestream/latest/developerguide/code-samples.list-batch-load-tasks.html\">code sample</a> for details.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=Timestream_20181101.ListBatchLoadTasks"
						}
					}
				},
				{
					"name": "List Databases",
					"value": "List Databases",
					"action": "List Databases",
					"description": "Returns a list of your Timestream databases. <a href=\"https://docs.aws.amazon.com/timestream/latest/developerguide/ts-limits.html\">Service quotas apply</a>. See <a href=\"https://docs.aws.amazon.com/timestream/latest/developerguide/code-samples.list-db.html\">code sample</a> for details. ",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=Timestream_20181101.ListDatabases"
						}
					}
				},
				{
					"name": "List Tables",
					"value": "List Tables",
					"action": "List Tables",
					"description": "Provides a list of tables, along with the name, status, and retention properties of each table. See <a href=\"https://docs.aws.amazon.com/timestream/latest/developerguide/code-samples.list-table.html\">code sample</a> for details. ",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=Timestream_20181101.ListTables"
						}
					}
				},
				{
					"name": "List Tags For Resource",
					"value": "List Tags For Resource",
					"action": "List Tags For Resource",
					"description": " Lists all tags on a Timestream resource. ",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=Timestream_20181101.ListTagsForResource"
						}
					}
				},
				{
					"name": "Resume Batch Load Task",
					"value": "Resume Batch Load Task",
					"action": "Resume Batch Load Task",
					"description": " ",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=Timestream_20181101.ResumeBatchLoadTask"
						}
					}
				},
				{
					"name": "Tag Resource",
					"value": "Tag Resource",
					"action": "Tag Resource",
					"description": " Associates a set of tags with a Timestream resource. You can then activate these user-defined tags so that they appear on the Billing and Cost Management console for cost allocation tracking. ",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=Timestream_20181101.TagResource"
						}
					}
				},
				{
					"name": "Untag Resource",
					"value": "Untag Resource",
					"action": "Untag Resource",
					"description": " Removes the association of tags from a Timestream resource. ",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=Timestream_20181101.UntagResource"
						}
					}
				},
				{
					"name": "Update Database",
					"value": "Update Database",
					"action": "Update Database",
					"description": "<p> Modifies the KMS key for an existing database. While updating the database, you must specify the database name and the identifier of the new KMS key to be used (<code>KmsKeyId</code>). If there are any concurrent <code>UpdateDatabase</code> requests, first writer wins. </p> <p>See <a href=\"https://docs.aws.amazon.com/timestream/latest/developerguide/code-samples.update-db.html\">code sample</a> for details.</p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=Timestream_20181101.UpdateDatabase"
						}
					}
				},
				{
					"name": "Update Table",
					"value": "Update Table",
					"action": "Update Table",
					"description": "<p>Modifies the retention duration of the memory store and magnetic store for your Timestream table. Note that the change in retention duration takes effect immediately. For example, if the retention period of the memory store was initially set to 2 hours and then changed to 24 hours, the memory store will be capable of holding 24 hours of data, but will be populated with 24 hours of data 22 hours after this change was made. Timestream does not retrieve data from the magnetic store to populate the memory store. </p> <p>See <a href=\"https://docs.aws.amazon.com/timestream/latest/developerguide/code-samples.update-table.html\">code sample</a> for details.</p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=Timestream_20181101.UpdateTable"
						}
					}
				},
				{
					"name": "Write Records",
					"value": "Write Records",
					"action": "Write Records",
					"description": "<p>Enables you to write your time-series data into Timestream. You can specify a single data point or a batch of data points to be inserted into the system. Timestream offers you a flexible schema that auto detects the column names and data types for your Timestream tables based on the dimension names and data types of the data points you specify when invoking writes into the database. </p> <p>Timestream supports eventual consistency read semantics. This means that when you query data immediately after writing a batch of data into Timestream, the query results might not reflect the results of a recently completed write operation. The results may also include some stale data. If you repeat the query request after a short time, the results should return the latest data. <a href=\"https://docs.aws.amazon.com/timestream/latest/developerguide/ts-limits.html\">Service quotas apply</a>. </p> <p>See <a href=\"https://docs.aws.amazon.com/timestream/latest/developerguide/code-samples.write.html\">code sample</a> for details.</p> <p> <b>Upserts</b> </p> <p>You can use the <code>Version</code> parameter in a <code>WriteRecords</code> request to update data points. Timestream tracks a version number with each record. <code>Version</code> defaults to <code>1</code> when it's not specified for the record in the request. Timestream updates an existing record’s measure value along with its <code>Version</code> when it receives a write request with a higher <code>Version</code> number for that record. When it receives an update request where the measure value is the same as that of the existing record, Timestream still updates <code>Version</code>, if it is greater than the existing value of <code>Version</code>. You can update a data point as many times as desired, as long as the value of <code>Version</code> continuously increases. </p> <p> For example, suppose you write a new record without indicating <code>Version</code> in the request. Timestream stores this record, and set <code>Version</code> to <code>1</code>. Now, suppose you try to update this record with a <code>WriteRecords</code> request of the same record with a different measure value but, like before, do not provide <code>Version</code>. In this case, Timestream will reject this update with a <code>RejectedRecordsException</code> since the updated record’s version is not greater than the existing value of Version. </p> <p>However, if you were to resend the update request with <code>Version</code> set to <code>2</code>, Timestream would then succeed in updating the record’s value, and the <code>Version</code> would be set to <code>2</code>. Next, suppose you sent a <code>WriteRecords</code> request with this same record and an identical measure value, but with <code>Version</code> set to <code>3</code>. In this case, Timestream would only update <code>Version</code> to <code>3</code>. Any further updates would need to send a version number greater than <code>3</code>, or the update requests would receive a <code>RejectedRecordsException</code>. </p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=Timestream_20181101.WriteRecords"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "POST /#X-Amz-Target=Timestream_20181101.CreateBatchLoadTask",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Batch Load Task"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "Timestream_20181101.CreateBatchLoadTask",
			"type": "options",
			"options": [
				{
					"name": "Timestream 20181101 Create Batch Load Task",
					"value": "Timestream_20181101.CreateBatchLoadTask"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Batch Load Task"
					]
				}
			}
		},
		{
			"displayName": "Client Token",
			"name": "ClientToken",
			"type": "string",
			"default": "",
			"description": "<p/>",
			"routing": {
				"send": {
					"property": "ClientToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Batch Load Task"
					]
				}
			}
		},
		{
			"displayName": "Data Model Configuration",
			"name": "DataModelConfiguration",
			"type": "json",
			"default": "{\n  \"DataModel\": {\n    \"TimeColumn\": {},\n    \"TimeUnit\": {},\n    \"DimensionMappings\": {},\n    \"MultiMeasureMappings\": {},\n    \"MixedMeasureMappings\": {},\n    \"MeasureNameColumn\": {}\n  },\n  \"DataModelS3Configuration\": {}\n}",
			"description": "<p/>",
			"routing": {
				"send": {
					"property": "DataModelConfiguration",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Batch Load Task"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Data Source Configuration",
			"name": "DataSourceConfiguration",
			"type": "json",
			"default": "{\n  \"DataSourceS3Configuration\": {\n    \"BucketName\": {},\n    \"ObjectKeyPrefix\": {}\n  },\n  \"CsvConfiguration\": {\n    \"ColumnSeparator\": {},\n    \"EscapeChar\": {},\n    \"QuoteChar\": {},\n    \"NullValue\": {},\n    \"TrimWhiteSpace\": {}\n  },\n  \"DataFormat\": {}\n}",
			"description": "Defines configuration details about the data source for a batch load task.",
			"routing": {
				"send": {
					"property": "DataSourceConfiguration",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Batch Load Task"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Report Configuration",
			"name": "ReportConfiguration",
			"type": "json",
			"default": "{\n  \"ReportS3Configuration\": {\n    \"BucketName\": {},\n    \"ObjectKeyPrefix\": {},\n    \"EncryptionOption\": {},\n    \"KmsKeyId\": {}\n  }\n}",
			"description": "Report configuration for a batch load task. This contains details about where error reports are stored.",
			"routing": {
				"send": {
					"property": "ReportConfiguration",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Batch Load Task"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Target Database Name",
			"name": "TargetDatabaseName",
			"type": "string",
			"default": "",
			"description": "Target Timestream database for a batch load task.",
			"routing": {
				"send": {
					"property": "TargetDatabaseName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Batch Load Task"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Target Table Name",
			"name": "TargetTableName",
			"type": "string",
			"default": "",
			"description": "Target Timestream table for a batch load task.",
			"routing": {
				"send": {
					"property": "TargetTableName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Batch Load Task"
					]
				}
			}
		},
		{
			"displayName": "Record Version",
			"name": "RecordVersion",
			"type": "number",
			"default": 0,
			"description": "<p/>",
			"routing": {
				"send": {
					"property": "RecordVersion",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Batch Load Task"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Batch Load Task"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=Timestream_20181101.CreateDatabase",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Database"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "Timestream_20181101.CreateDatabase",
			"type": "options",
			"options": [
				{
					"name": "Timestream 20181101 Create Database",
					"value": "Timestream_20181101.CreateDatabase"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Database"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Database Name",
			"name": "DatabaseName",
			"type": "string",
			"default": "",
			"description": "The name of the Timestream database.",
			"routing": {
				"send": {
					"property": "DatabaseName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Database"
					]
				}
			}
		},
		{
			"displayName": "Kms Key ID",
			"name": "KmsKeyId",
			"type": "string",
			"default": "",
			"description": "The KMS key for the database. If the KMS key is not specified, the database will be encrypted with a Timestream managed KMS key located in your account. For more information, see <a href=\"https://docs.aws.amazon.com/kms/latest/developerguide/concepts.html#aws-managed-cmk\">Amazon Web Services managed keys</a>.",
			"routing": {
				"send": {
					"property": "KmsKeyId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Database"
					]
				}
			}
		},
		{
			"displayName": "Tags",
			"name": "Tags",
			"type": "json",
			"default": "[\n  {\n    \"Value\": {}\n  }\n]",
			"description": " A list of key-value pairs to label the table. ",
			"routing": {
				"send": {
					"property": "Tags",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Database"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Database"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=Timestream_20181101.CreateTable",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Table"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "Timestream_20181101.CreateTable",
			"type": "options",
			"options": [
				{
					"name": "Timestream 20181101 Create Table",
					"value": "Timestream_20181101.CreateTable"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Table"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Database Name",
			"name": "DatabaseName",
			"type": "string",
			"default": "",
			"description": "The name of the Timestream database.",
			"routing": {
				"send": {
					"property": "DatabaseName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Table"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Table Name",
			"name": "TableName",
			"type": "string",
			"default": "",
			"description": "The name of the Timestream table.",
			"routing": {
				"send": {
					"property": "TableName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Table"
					]
				}
			}
		},
		{
			"displayName": "Retention Properties",
			"name": "RetentionProperties",
			"type": "json",
			"default": "{\n  \"MagneticStoreRetentionPeriodInDays\": {}\n}",
			"description": "The duration for which your time-series data must be stored in the memory store and the magnetic store.",
			"routing": {
				"send": {
					"property": "RetentionProperties",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Table"
					]
				}
			}
		},
		{
			"displayName": "Tags",
			"name": "Tags",
			"type": "json",
			"default": "[\n  {\n    \"Value\": {}\n  }\n]",
			"description": " A list of key-value pairs to label the table. ",
			"routing": {
				"send": {
					"property": "Tags",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Table"
					]
				}
			}
		},
		{
			"displayName": "Magnetic Store Write Properties",
			"name": "MagneticStoreWriteProperties",
			"type": "json",
			"default": "{\n  \"MagneticStoreRejectedDataLocation\": {}\n}",
			"description": "Contains properties to set on the table when enabling magnetic store writes.",
			"routing": {
				"send": {
					"property": "MagneticStoreWriteProperties",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Table"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Table"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=Timestream_20181101.DeleteDatabase",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Database"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "Timestream_20181101.DeleteDatabase",
			"type": "options",
			"options": [
				{
					"name": "Timestream 20181101 Delete Database",
					"value": "Timestream_20181101.DeleteDatabase"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Database"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Database Name",
			"name": "DatabaseName",
			"type": "string",
			"default": "",
			"description": "The name of the Timestream database to be deleted.",
			"routing": {
				"send": {
					"property": "DatabaseName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Database"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Database"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=Timestream_20181101.DeleteTable",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Table"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "Timestream_20181101.DeleteTable",
			"type": "options",
			"options": [
				{
					"name": "Timestream 20181101 Delete Table",
					"value": "Timestream_20181101.DeleteTable"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Table"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Database Name",
			"name": "DatabaseName",
			"type": "string",
			"default": "",
			"description": "The name of the database where the Timestream database is to be deleted.",
			"routing": {
				"send": {
					"property": "DatabaseName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Table"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Table Name",
			"name": "TableName",
			"type": "string",
			"default": "",
			"description": "The name of the Timestream table to be deleted.",
			"routing": {
				"send": {
					"property": "TableName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Table"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Table"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=Timestream_20181101.DescribeBatchLoadTask",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Batch Load Task"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "Timestream_20181101.DescribeBatchLoadTask",
			"type": "options",
			"options": [
				{
					"name": "Timestream 20181101 Describe Batch Load Task",
					"value": "Timestream_20181101.DescribeBatchLoadTask"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Batch Load Task"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Task ID",
			"name": "TaskId",
			"type": "string",
			"default": "",
			"description": "The ID of the batch load task.",
			"routing": {
				"send": {
					"property": "TaskId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Batch Load Task"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Batch Load Task"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=Timestream_20181101.DescribeDatabase",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Database"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "Timestream_20181101.DescribeDatabase",
			"type": "options",
			"options": [
				{
					"name": "Timestream 20181101 Describe Database",
					"value": "Timestream_20181101.DescribeDatabase"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Database"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Database Name",
			"name": "DatabaseName",
			"type": "string",
			"default": "",
			"description": "The name of the Timestream database.",
			"routing": {
				"send": {
					"property": "DatabaseName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Database"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Database"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=Timestream_20181101.DescribeEndpoints",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Endpoints"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "Timestream_20181101.DescribeEndpoints",
			"type": "options",
			"options": [
				{
					"name": "Timestream 20181101 Describe Endpoints",
					"value": "Timestream_20181101.DescribeEndpoints"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Endpoints"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Endpoints"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=Timestream_20181101.DescribeTable",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Table"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "Timestream_20181101.DescribeTable",
			"type": "options",
			"options": [
				{
					"name": "Timestream 20181101 Describe Table",
					"value": "Timestream_20181101.DescribeTable"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Table"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Database Name",
			"name": "DatabaseName",
			"type": "string",
			"default": "",
			"description": "The name of the Timestream database.",
			"routing": {
				"send": {
					"property": "DatabaseName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Table"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Table Name",
			"name": "TableName",
			"type": "string",
			"default": "",
			"description": "The name of the Timestream table.",
			"routing": {
				"send": {
					"property": "TableName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Table"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Table"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=Timestream_20181101.ListBatchLoadTasks",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Batch Load Tasks"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "MaxResults",
			"description": "Pagination limit",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "MaxResults",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Batch Load Tasks"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"description": "Pagination token",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "NextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Batch Load Tasks"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "Timestream_20181101.ListBatchLoadTasks",
			"type": "options",
			"options": [
				{
					"name": "Timestream 20181101 List Batch Load Tasks",
					"value": "Timestream_20181101.ListBatchLoadTasks"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Batch Load Tasks"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"type": "string",
			"default": "",
			"description": "A token to specify where to start paginating. This is the NextToken from a previously truncated response.",
			"routing": {
				"send": {
					"property": "NextToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Batch Load Tasks"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "MaxResults",
			"type": "number",
			"default": 0,
			"description": "The total number of items to return in the output. If the total number of items available is more than the value specified, a NextToken is provided in the output. To resume pagination, provide the NextToken value as argument of a subsequent API invocation.",
			"routing": {
				"send": {
					"property": "MaxResults",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Batch Load Tasks"
					]
				}
			}
		},
		{
			"displayName": "Task Status",
			"name": "TaskStatus",
			"type": "options",
			"default": "CREATED",
			"description": "Status of the batch load task.",
			"options": [
				{
					"name": "CREATED",
					"value": "CREATED"
				},
				{
					"name": "IN PROGRESS",
					"value": "IN_PROGRESS"
				},
				{
					"name": "FAILED",
					"value": "FAILED"
				},
				{
					"name": "SUCCEEDED",
					"value": "SUCCEEDED"
				},
				{
					"name": "PROGRESS STOPPED",
					"value": "PROGRESS_STOPPED"
				},
				{
					"name": "PENDING RESUME",
					"value": "PENDING_RESUME"
				}
			],
			"routing": {
				"send": {
					"property": "TaskStatus",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Batch Load Tasks"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Batch Load Tasks"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=Timestream_20181101.ListDatabases",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Databases"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "MaxResults",
			"description": "Pagination limit",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "MaxResults",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Databases"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"description": "Pagination token",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "NextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Databases"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "Timestream_20181101.ListDatabases",
			"type": "options",
			"options": [
				{
					"name": "Timestream 20181101 List Databases",
					"value": "Timestream_20181101.ListDatabases"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Databases"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"type": "string",
			"default": "",
			"description": "The pagination token. To resume pagination, provide the NextToken value as argument of a subsequent API invocation.",
			"routing": {
				"send": {
					"property": "NextToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Databases"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "MaxResults",
			"type": "number",
			"default": 0,
			"description": "The total number of items to return in the output. If the total number of items available is more than the value specified, a NextToken is provided in the output. To resume pagination, provide the NextToken value as argument of a subsequent API invocation.",
			"routing": {
				"send": {
					"property": "MaxResults",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Databases"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Databases"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=Timestream_20181101.ListTables",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Tables"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "MaxResults",
			"description": "Pagination limit",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "MaxResults",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Tables"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"description": "Pagination token",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "NextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Tables"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "Timestream_20181101.ListTables",
			"type": "options",
			"options": [
				{
					"name": "Timestream 20181101 List Tables",
					"value": "Timestream_20181101.ListTables"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Tables"
					]
				}
			}
		},
		{
			"displayName": "Database Name",
			"name": "DatabaseName",
			"type": "string",
			"default": "",
			"description": "The name of the Timestream database.",
			"routing": {
				"send": {
					"property": "DatabaseName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Tables"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"type": "string",
			"default": "",
			"description": "The pagination token. To resume pagination, provide the NextToken value as argument of a subsequent API invocation.",
			"routing": {
				"send": {
					"property": "NextToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Tables"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "MaxResults",
			"type": "number",
			"default": 0,
			"description": "The total number of items to return in the output. If the total number of items available is more than the value specified, a NextToken is provided in the output. To resume pagination, provide the NextToken value as argument of a subsequent API invocation.",
			"routing": {
				"send": {
					"property": "MaxResults",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Tables"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Tables"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=Timestream_20181101.ListTagsForResource",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Tags For Resource"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "Timestream_20181101.ListTagsForResource",
			"type": "options",
			"options": [
				{
					"name": "Timestream 20181101 List Tags For Resource",
					"value": "Timestream_20181101.ListTagsForResource"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Tags For Resource"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Resource ARN",
			"name": "ResourceARN",
			"type": "string",
			"default": "",
			"description": " The Timestream resource with tags to be listed. This value is an Amazon Resource Name (ARN). ",
			"routing": {
				"send": {
					"property": "ResourceARN",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Tags For Resource"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Tags For Resource"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=Timestream_20181101.ResumeBatchLoadTask",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Resume Batch Load Task"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "Timestream_20181101.ResumeBatchLoadTask",
			"type": "options",
			"options": [
				{
					"name": "Timestream 20181101 Resume Batch Load Task",
					"value": "Timestream_20181101.ResumeBatchLoadTask"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Resume Batch Load Task"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Task ID",
			"name": "TaskId",
			"type": "string",
			"default": "",
			"description": "The ID of the batch load task to resume.",
			"routing": {
				"send": {
					"property": "TaskId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Resume Batch Load Task"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Resume Batch Load Task"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=Timestream_20181101.TagResource",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Tag Resource"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "Timestream_20181101.TagResource",
			"type": "options",
			"options": [
				{
					"name": "Timestream 20181101 Tag Resource",
					"value": "Timestream_20181101.TagResource"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Tag Resource"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Resource ARN",
			"name": "ResourceARN",
			"type": "string",
			"default": "",
			"description": " Identifies the Timestream resource to which tags should be added. This value is an Amazon Resource Name (ARN). ",
			"routing": {
				"send": {
					"property": "ResourceARN",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Tag Resource"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Tags",
			"name": "Tags",
			"type": "json",
			"default": "[\n  {\n    \"Value\": {}\n  }\n]",
			"description": " The tags to be assigned to the Timestream resource. ",
			"routing": {
				"send": {
					"property": "Tags",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Tag Resource"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Tag Resource"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=Timestream_20181101.UntagResource",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Untag Resource"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "Timestream_20181101.UntagResource",
			"type": "options",
			"options": [
				{
					"name": "Timestream 20181101 Untag Resource",
					"value": "Timestream_20181101.UntagResource"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Untag Resource"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Resource ARN",
			"name": "ResourceARN",
			"type": "string",
			"default": "",
			"description": " The Timestream resource that the tags will be removed from. This value is an Amazon Resource Name (ARN). ",
			"routing": {
				"send": {
					"property": "ResourceARN",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Untag Resource"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Tag Keys",
			"name": "TagKeys",
			"type": "json",
			"default": "[\n  null\n]",
			"description": " A list of tags keys. Existing tags of the resource whose keys are members of this list will be removed from the Timestream resource. ",
			"routing": {
				"send": {
					"property": "TagKeys",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Untag Resource"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Untag Resource"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=Timestream_20181101.UpdateDatabase",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Database"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "Timestream_20181101.UpdateDatabase",
			"type": "options",
			"options": [
				{
					"name": "Timestream 20181101 Update Database",
					"value": "Timestream_20181101.UpdateDatabase"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Database"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Database Name",
			"name": "DatabaseName",
			"type": "string",
			"default": "",
			"description": " The name of the database. ",
			"routing": {
				"send": {
					"property": "DatabaseName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Database"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Kms Key ID",
			"name": "KmsKeyId",
			"type": "string",
			"default": "",
			"description": "<p> The identifier of the new KMS key (<code>KmsKeyId</code>) to be used to encrypt the data stored in the database. If the <code>KmsKeyId</code> currently registered with the database is the same as the <code>KmsKeyId</code> in the request, there will not be any update. </p> <p>You can specify the <code>KmsKeyId</code> using any of the following:</p> <ul> <li> <p>Key ID: <code>1234abcd-12ab-34cd-56ef-1234567890ab</code> </p> </li> <li> <p>Key ARN: <code>arn:aws:kms:us-east-1:111122223333:key/1234abcd-12ab-34cd-56ef-1234567890ab</code> </p> </li> <li> <p>Alias name: <code>alias/ExampleAlias</code> </p> </li> <li> <p>Alias ARN: <code>arn:aws:kms:us-east-1:111122223333:alias/ExampleAlias</code> </p> </li> </ul>",
			"routing": {
				"send": {
					"property": "KmsKeyId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Database"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Database"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=Timestream_20181101.UpdateTable",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Table"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "Timestream_20181101.UpdateTable",
			"type": "options",
			"options": [
				{
					"name": "Timestream 20181101 Update Table",
					"value": "Timestream_20181101.UpdateTable"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Table"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Database Name",
			"name": "DatabaseName",
			"type": "string",
			"default": "",
			"description": "The name of the Timestream database.",
			"routing": {
				"send": {
					"property": "DatabaseName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Table"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Table Name",
			"name": "TableName",
			"type": "string",
			"default": "",
			"description": "The name of the Timestream table.",
			"routing": {
				"send": {
					"property": "TableName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Table"
					]
				}
			}
		},
		{
			"displayName": "Retention Properties",
			"name": "RetentionProperties",
			"type": "json",
			"default": "{\n  \"MagneticStoreRetentionPeriodInDays\": {}\n}",
			"description": "The retention duration of the memory store and the magnetic store.",
			"routing": {
				"send": {
					"property": "RetentionProperties",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Table"
					]
				}
			}
		},
		{
			"displayName": "Magnetic Store Write Properties",
			"name": "MagneticStoreWriteProperties",
			"type": "json",
			"default": "{\n  \"MagneticStoreRejectedDataLocation\": {}\n}",
			"description": "Contains properties to set on the table when enabling magnetic store writes.",
			"routing": {
				"send": {
					"property": "MagneticStoreWriteProperties",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Table"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Table"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=Timestream_20181101.WriteRecords",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Write Records"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "Timestream_20181101.WriteRecords",
			"type": "options",
			"options": [
				{
					"name": "Timestream 20181101 Write Records",
					"value": "Timestream_20181101.WriteRecords"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Write Records"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Database Name",
			"name": "DatabaseName",
			"type": "string",
			"default": "",
			"description": "The name of the Timestream database.",
			"routing": {
				"send": {
					"property": "DatabaseName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Write Records"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Table Name",
			"name": "TableName",
			"type": "string",
			"default": "",
			"description": "The name of the Timestream table.",
			"routing": {
				"send": {
					"property": "TableName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Write Records"
					]
				}
			}
		},
		{
			"displayName": "Common Attributes",
			"name": "CommonAttributes",
			"type": "json",
			"default": "{\n  \"Dimensions\": [\n    {\n      \"Name\": {},\n      \"Value\": {},\n      \"DimensionValueType\": {}\n    }\n  ],\n  \"MeasureName\": {},\n  \"MeasureValue\": {},\n  \"MeasureValueType\": {},\n  \"Time\": {},\n  \"TimeUnit\": {},\n  \"Version\": {},\n  \"MeasureValues\": {}\n}",
			"description": "A record that contains the common measure, dimension, time, and version attributes shared across all the records in the request. The measure and dimension attributes specified will be merged with the measure and dimension attributes in the records object when the data is written into Timestream. Dimensions may not overlap, or a <code>ValidationException</code> will be thrown. In other words, a record must contain dimensions with unique names. ",
			"routing": {
				"send": {
					"property": "CommonAttributes",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Write Records"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Records",
			"name": "Records",
			"type": "json",
			"default": "[\n  {\n    \"Dimensions\": [\n      {\n        \"Name\": {},\n        \"Value\": {},\n        \"DimensionValueType\": {}\n      }\n    ],\n    \"MeasureName\": {},\n    \"MeasureValue\": {},\n    \"MeasureValueType\": {},\n    \"Time\": {},\n    \"TimeUnit\": {},\n    \"Version\": {},\n    \"MeasureValues\": {}\n  }\n]",
			"description": "An array of records that contain the unique measure, dimension, time, and version attributes for each time-series data point. ",
			"routing": {
				"send": {
					"property": "Records",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Write Records"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Write Records"
					]
				}
			}
		},
];
