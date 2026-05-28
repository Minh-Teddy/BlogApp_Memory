package com.ted.Backend.Configuration.Utils;

import com.drew.imaging.ImageMetadataReader;
import com.drew.lang.GeoLocation;
import com.drew.metadata.Metadata;
import com.drew.metadata.exif.ExifSubIFDDirectory;
import com.drew.metadata.exif.GpsDirectory;
import com.fasterxml.classmate.AnnotationOverrides;
import com.ted.Backend.Dto.ExifResponse;
import lombok.AllArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Component;
import org.springframework.web.multipart.MultipartFile;

import java.io.InputStream;
import java.time.LocalDateTime;
import java.time.ZoneId;
@Slf4j
@Component
@AllArgsConstructor
public class Exif{

    public ExifResponse extract(MultipartFile file) {

        try(InputStream is = file.getInputStream()) {
            Metadata metadata = ImageMetadataReader.readMetadata(is);

            LocalDateTime dateTaken = extractDateTime(metadata);
            Double latitude = null;
            Double longitude = null;

            // Lấy GPS
            GpsDirectory gpsDir = metadata.getFirstDirectoryOfType(GpsDirectory.class);
            if (gpsDir != null) {
                GeoLocation geo = gpsDir.getGeoLocation();
                if (geo != null && !geo.isZero()) {
                    latitude = geo.getLatitude();
                    longitude = geo.getLongitude();
                }
            }

            return ExifResponse.builder()
                    .dateTaken(dateTaken)
                    .latitude(latitude)
                    .longitude(longitude)
                    .build();

        } catch (Exception e) {
            // Ảnh không có EXIF → trả về object rỗng, không throw
            log.warn("Không đọc được EXIF: {}", e.getMessage());
            return ExifResponse.empty();
        }
    }

    private LocalDateTime extractDateTime(Metadata metadata) {
        // Ưu tiên ExifSubIFD (chính xác nhất)
        ExifSubIFDDirectory exifDir = metadata.getFirstDirectoryOfType(ExifSubIFDDirectory.class);
        if (exifDir != null) {
            java.util.Date date = exifDir.getDate(ExifSubIFDDirectory.TAG_DATETIME_ORIGINAL);
            if (date != null) {
                return date.toInstant()
                        .atZone(ZoneId.of("UTC"))
                        .toLocalDateTime();
            }
        }
        return null;
    }
}
