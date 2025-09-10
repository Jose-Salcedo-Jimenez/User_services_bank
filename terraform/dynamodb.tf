resource "aws_dynamodb_table" "users"{
    name = "users"
    billing_mode = "PAY_PER_REQUEST"
    hash_key = "documentNumber"

    attribute{
        name = "documentNumber"
        type = "S"
    }

    tags = {
        Environment = "dev"
        Service = "user-service"
    }

    lifecycle {
    prevent_destroy = true
    ignore_changes  = all
  }
}