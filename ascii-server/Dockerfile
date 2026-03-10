FROM ubuntu:23.04

RUN apt-get update && apt-get install -y --no-install-recommends \
ucspi-tcp=1:0.88-7 \
&& apt-get clean \
&& rm -rf /var/lib/apt/lists/*

COPY http_response.sh http_response.sh

EXPOSE 8081

CMD ["tcpserver", "0", "8081", "./http_response.sh"]
