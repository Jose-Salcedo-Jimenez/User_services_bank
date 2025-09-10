data "archive_file" "lambda_package"{
    type = "zip"
    source_dir = "${path.module}/../dist"
    output_path = "${path.module}/../dist/register-user.zip"
} 

resource "aws_lambda_function" "register_user"{
    function_name = "register-user"
    role = aws_iam_role.lambda_exec_role.arn
    handler = "handlers/registerUser.handler"
    runtime = "nodejs20.x"

    filename = data.archive_file.lambda_package.output_path
    source_code_hash = data.archive_file.lambda_package.output_base64sha256

    environment{
        variables = {
            USER_TABLE = aws_dynamodb_table.users.name
            USER_EVENTS_QUEUE = aws_sqs_queue.user_events.url
            NODE_ENV          = "development"
        }
    }
}